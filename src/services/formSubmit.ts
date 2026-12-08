import { crmApi, type InquiryTrackingOptions } from '@/services/crmApi';
import { customerBookingApi } from '@/services/customerBookingApi';
import {
  areaKeyForForm,
  calculateCatalogQuotePrice,
  type CatalogRate,
  PEST_SERVICE_LABELS,
} from '@/utils/catalogPricing';
import {
  bookingPlanLabelForNotes,
  showTreatmentQualityForPests,
} from '@/config/serviceOptions';
import { resolveCityFromAddress, toBookingTime24, toPreferredTime } from '@/utils/clockTime';
import type { HomeFormData } from '@/utils/formStorage';
import {
  getBookingSessionId,
  getStoredInquiryId,
  readUtmParams,
  setStoredInquiryId,
} from '@/utils/bookingSession';
import { personNameValidationError, sanitizePersonNameInput } from '@/utils/personName';

export function isValidBookingMobile(phone: string | undefined | null): boolean {
  return /^\d{10}$/.test(String(phone || '').replace(/\D/g, ''));
}

/**
 * Silent Website Lead upsert from the home booking form.
 * Fires as soon as mobile is a valid 10-digit number (name optional) so CRM +
 * Telegram capture the lead immediately. Failures are swallowed — never blocks
 * Confirm Booking.
 */
export async function silentUpsertWebsiteInquiry(
  formData: Record<string, unknown>,
  tracking?: InquiryTrackingOptions,
): Promise<{ ok: true; inquiryId: number } | { ok: false }> {
  try {
    const cleanPhone = String(formData.phone || '').replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      return { ok: false };
    }

    const sessionId = getBookingSessionId();
    const utm = readUtmParams();
    const pageUrl =
      typeof window !== 'undefined' ? window.location.href.split('#')[0] : undefined;

    // Real name when known (letters only); empty → backend "Website Lead" placeholder.
    // Never block silent mobile capture on name validation.
    const customerName = sanitizePersonNameInput(String(formData.name || '')).trim();

    const mapped = crmApi.mapFormDataToInquiry(
      {
        ...(formData as Parameters<typeof crmApi.mapFormDataToInquiry>[0]),
        phone: cleanPhone,
        name: customerName,
      },
      'home',
      {
        ...tracking,
        leadSource: tracking?.leadSource || 'Website Booking Form',
      },
    );

    const payload = {
      ...mapped,
      booking_session_id: sessionId,
      page_url: pageUrl,
      ...utm,
      remark: mapped.remark || 'Lead source: Website Booking Form',
    };

    const result = await crmApi.upsertWebsiteInquiry(payload);
    if (result.success && result.data?.id) {
      setStoredInquiryId(result.data.id);
      return { ok: true, inquiryId: result.data.id };
    }
    return { ok: false };
  } catch {
    return { ok: false };
  }
}

export async function submitContactForm(formData: {
  name: string;
  email: string;
  phone: string;
  service?: string;
  message: string;
}) {
  const name = sanitizePersonNameInput(formData.name?.trim() || '').trim();
  const message = formData.message?.trim() || '';

  const nameErr = personNameValidationError(name, { required: true });
  if (nameErr) {
    return { ok: false, error: nameErr };
  }

  const cleanPhone = formData.phone.replace(/\D/g, '');
  if (cleanPhone.length !== 10) {
    return { ok: false, error: 'Phone number must be exactly 10 digits' };
  }

  if (message.length < 10) {
    return { ok: false, error: 'Message must be at least 10 characters long' };
  }

  if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    return { ok: false, error: 'Please enter a valid email address' };
  }

  const crmData = {
    name,
    mobile: cleanPhone,
    email: formData.email,
    city: 'Mumbai',
    service_interest: formData.service || 'General Inquiry',
    message,
  };

  const validation = crmApi.validateInquiryData(crmData);
  if (!validation.isValid) {
    const firstError = Object.values(validation.errors)[0];
    return { ok: false, error: firstError || 'Please check your form' };
  }

  const crmResponse = await crmApi.submitInquiry(crmData);
  if (crmResponse.success) {
    return {
      ok: true,
      message: 'Contact form submitted successfully! We will get back to you soon.',
    };
  }

  return {
    ok: false,
    error: crmResponse.error || 'Failed to submit contact form',
  };
}

export type HomeInquirySubmitResult =
  | { ok: true; message: string }
  | { ok: false; error: string };

export type InspectionLeadSubmitResult =
  | { ok: true; message: string; inquiryId?: number }
  | { ok: false; error: string };

/**
 * Society Free / Society Paid / Commercial — create Website Lead with
 * status Inspection Requested + WhatsApp confirmation (backend).
 */
export async function submitInspectionLeadForm(
  formData: Record<string, unknown>,
  tracking?: InquiryTrackingOptions,
): Promise<InspectionLeadSubmitResult> {
  const home = formData as unknown as HomeFormData;
  const category = crmApi.resolveLeadCategory(home);

  if (
    category !== 'society-free' &&
    category !== 'society-paid' &&
    category !== 'commercial'
  ) {
    return { ok: false, error: 'Invalid inspection category' };
  }

  const name = sanitizePersonNameInput(String(home.name || '')).trim();
  const nameErr = personNameValidationError(name, { required: true });
  if (nameErr) {
    return { ok: false, error: nameErr };
  }

  const cleanPhone = String(home.phone || '').replace(/\D/g, '');
  if (cleanPhone.length !== 10) {
    return { ok: false, error: 'Phone number must be exactly 10 digits' };
  }

  const propertyName = String(home.propertyName || '').trim();
  if (propertyName.length < 2) {
    return {
      ok: false,
      error:
        category === 'commercial'
          ? 'Please enter business / property name'
          : 'Please enter society name',
    };
  }

  const area = (home.streetAddress || home.address || '').trim();
  if (area.length < 2) {
    return { ok: false, error: 'Please enter area / pincode' };
  }

  if (category === 'society-paid' && !(home.pestTypes || []).length) {
    return { ok: false, error: 'Please select at least one paid service' };
  }

  if (category === 'commercial') {
    if (!String(home.commercialPropertyType || '').trim()) {
      return { ok: false, error: 'Please select a property type' };
    }
    if (!(home.pestTypes || []).length) {
      return { ok: false, error: 'Please select at least one pest problem' };
    }
  }

  const sessionId = getBookingSessionId();
  const utm = readUtmParams();
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href.split('#')[0] : undefined;

  const mapped = crmApi.mapFormDataToInquiry(
    {
      ...home,
      phone: cleanPhone,
      name,
      propertyName,
      streetAddress: area,
      estimatedPrice: 0,
    },
    'home',
    {
      ...tracking,
      leadSource: tracking?.leadSource || 'Website Booking Form',
    },
  );

  const payload = {
    ...mapped,
    booking_session_id: sessionId,
    page_url: pageUrl,
    ...utm,
    status: 'Inspection Requested',
    is_inspection_required: true,
    estimated_price: 0,
    remark:
      mapped.remark ||
      `Lead source: Website · Category: ${category} · Status: Inspection Requested`,
  };

  const result = await crmApi.upsertWebsiteInquiry(payload);
  if (result.success) {
    if (result.data?.id) {
      setStoredInquiryId(result.data.id);
    }
    const msg =
      category === 'society-free'
        ? 'Free inspection booked! We will contact you on WhatsApp shortly.'
        : category === 'society-paid'
          ? 'Paid inspection request received! We will contact you on WhatsApp shortly.'
          : 'Inspection & quotation request received! We will contact you on WhatsApp shortly.';
    return { ok: true, message: msg, inquiryId: result.data?.id };
  }

  return {
    ok: false,
    error: result.error || 'Failed to submit inspection request',
  };
}

/** Classic quote/inquiry lead — POST /api/inquiries/ (not a website booking). */
export async function submitHomeInquiryForm(
  formData: Record<string, unknown>,
  tracking?: InquiryTrackingOptions,
): Promise<HomeInquirySubmitResult> {
  if (
    !formData.pestTypes ||
    !(formData.pestTypes as string[]).length ||
    !formData.phone
  ) {
    return { ok: false, error: 'Missing required fields' };
  }

  const name = sanitizePersonNameInput(String(formData.name || '')).trim();
  const nameErr = personNameValidationError(name, { required: true });
  if (nameErr) {
    return { ok: false, error: nameErr };
  }

  const cleanPhone = String(formData.phone).replace(/\D/g, '');
  if (cleanPhone.length !== 10) {
    return { ok: false, error: 'Phone number must be exactly 10 digits' };
  }

  const inquiryData = crmApi.mapFormDataToInquiry(
    {
      ...(formData as Parameters<typeof crmApi.mapFormDataToInquiry>[0]),
      phone: cleanPhone,
      name,
    },
    'home',
    tracking,
  );
  const crmResult = await crmApi.submitInquiry(inquiryData);

  if (crmResult.success) {
    return {
      ok: true,
      message: 'Quote request submitted successfully! We will contact you soon.',
    };
  }

  return {
    ok: false,
    error: crmResult.error || 'Failed to submit quote request',
  };
}

export type HomeBookingSubmitResult =
  | {
      ok: true;
      message: string;
      bookingId?: number;
      bookingCode?: string;
      priceConfirmationPending?: boolean;
    }
  | { ok: false; error: string; code?: string };

export type HomeBookingOtpSendResult =
  | {
      ok: true;
      message: string;
      mobile: string;
      expiresIn: number;
      resendAfter: number;
      delivery: string;
      /** Only present when Django DEBUG=True — local testing aid. */
      devOtp?: string;
    }
  | { ok: false; error: string; code?: string; retryAfter?: number };

/** Send OTP for home website booking (before create). */
export async function sendHomeBookingOtp(
  formData: Record<string, unknown>,
): Promise<HomeBookingOtpSendResult> {
  const name = sanitizePersonNameInput(String(formData.name || '')).trim();
  const nameErr = personNameValidationError(name, { required: true });
  if (nameErr) {
    return { ok: false, error: nameErr };
  }

  const cleanPhone = String(formData.phone || '').replace(/\D/g, '');
  if (cleanPhone.length !== 10) {
    return { ok: false, error: 'Phone number must be exactly 10 digits' };
  }

  const result = await customerBookingApi.sendBookingOtp(cleanPhone, name);
  if (result.success && result.data) {
    return {
      ok: true,
      message: result.data.message,
      mobile: result.data.mobile,
      expiresIn: result.data.expires_in,
      resendAfter: result.data.resend_after ?? 0,
      delivery: result.data.delivery,
      devOtp: result.data.dev_otp,
    };
  }

  return {
    ok: false,
    error: result.error || 'Failed to send OTP',
    code: result.code,
    retryAfter: result.retry_after,
  };
}

export type HomeBookingOtpVerifyResult =
  | { ok: true; otpVerificationToken: string; message: string; expiresIn: number }
  | { ok: false; error: string; code?: string };

/** Verify OTP and receive short-lived booking verification token. */
export async function verifyHomeBookingOtp(
  mobile: string,
  otp: string,
): Promise<HomeBookingOtpVerifyResult> {
  const cleanPhone = String(mobile || '').replace(/\D/g, '');
  const cleanOtp = String(otp || '').replace(/\D/g, '');
  if (cleanPhone.length !== 10) {
    return { ok: false, error: 'Phone number must be exactly 10 digits' };
  }
  if (cleanOtp.length !== 4) {
    return { ok: false, error: 'Enter the 4-digit OTP' };
  }

  const result = await customerBookingApi.verifyBookingOtp(cleanPhone, cleanOtp);
  if (result.success && result.data?.otp_verification_token) {
    return {
      ok: true,
      otpVerificationToken: result.data.otp_verification_token,
      message: result.data.message,
      expiresIn: result.data.expires_in,
    };
  }

  return {
    ok: false,
    error: result.error || 'Invalid OTP',
    code: result.code,
  };
}

/** Direct website booking — customer booking API (home Confirm Booking). Requires OTP token. */
export async function submitHomeBookingForm(
  formData: Record<string, unknown>,
  tracking?: InquiryTrackingOptions,
  catalogRates: CatalogRate[] = [],
  otpVerificationToken?: string,
): Promise<HomeBookingSubmitResult> {
  const pestTypesRaw = formData.pestTypes;
  const pestTypes = Array.isArray(pestTypesRaw)
    ? (pestTypesRaw as string[]).filter(Boolean)
    : [];
  const phoneRaw = formData.phone;

  if (pestTypes.length === 0) {
    return { ok: false, error: 'Please select at least one service' };
  }
  if (phoneRaw === undefined || phoneRaw === null || String(phoneRaw).trim() === '') {
    return { ok: false, error: 'Phone number is required' };
  }

  const token = (otpVerificationToken || '').trim();
  if (!token) {
    return {
      ok: false,
      error: 'Please verify the OTP sent to your mobile before confirming.',
      code: 'otp_verification_required',
    };
  }

  const name = sanitizePersonNameInput(String(formData.name || '')).trim();
  const nameErr = personNameValidationError(name, { required: true });
  if (nameErr) {
    return { ok: false, error: nameErr };
  }

  const cleanPhone = String(phoneRaw).replace(/\D/g, '');
  if (cleanPhone.length !== 10) {
    return { ok: false, error: 'Phone number must be exactly 10 digits' };
  }

  const home = formData as unknown as HomeFormData;
  const address = (home.streetAddress || home.address || '').trim();
  if (address.length < 5) {
    return { ok: false, error: 'Please enter your service address' };
  }

  const preferredDate = (home.preferredDate || '').trim();
  const preferredTime = toPreferredTime(home.preferredTime || '');
  const bookingTime24 = toBookingTime24(preferredTime);
  if (!preferredDate) {
    return { ok: false, error: 'Please select a preferred date' };
  }
  if (!bookingTime24) {
    return { ok: false, error: 'Please select a preferred time' };
  }

  const premiseType = home.premiseType;
  // Confirm Booking is residential-only. Society / Commercial use inspection lead submit.
  if (premiseType !== 'residential') {
    return { ok: false, error: 'Please select Residential for Confirm Booking' };
  }

  const isInspection = pestTypes.includes('hotel-commercial');

  const serviceType = home.serviceType;
  const treatmentQuality = home.treatmentQuality;
  const needsTreatmentQuality = showTreatmentQualityForPests(pestTypes);

  if (!isInspection) {
    if (!home.premiseSize) {
      return { ok: false, error: 'Please select a premise size' };
    }
    if (
      needsTreatmentQuality &&
      treatmentQuality !== 'standard' &&
      treatmentQuality !== 'premium'
    ) {
      return { ok: false, error: 'Please select treatment quality' };
    }
    if (serviceType !== 'amc' && serviceType !== 'one-time') {
      return { ok: false, error: 'Please select a service plan' };
    }
  }

  const planType = isInspection ? 'one-time' : serviceType!;
  // Non-cockroach path uses catalog default (standard); cockroach requires an explicit pick.
  const quality: 'standard' | 'premium' =
    isInspection || !needsTreatmentQuality
      ? treatmentQuality === 'premium'
        ? 'premium'
        : 'standard'
      : (treatmentQuality as 'standard' | 'premium');

  const quote = calculateCatalogQuotePrice({
    rates: catalogRates,
    pestTypes,
    premiseType,
    premiseSize: home.premiseSize,
    serviceType: planType,
    treatmentQuality: quality,
  });

  const city = resolveCityFromAddress(address, tracking?.defaultCity);
  const bhkSize = areaKeyForForm(premiseType, home.premiseSize);
  const propertyType = 'Home / Flat';
  const bookingType = planType === 'amc' ? 'amc' : 'one_time';
  const qualityLabel = needsTreatmentQuality
    ? quality === 'premium'
      ? 'Premium'
      : 'Standard'
    : 'Standard';
  const planLabel = bookingPlanLabelForNotes(pestTypes, planType);
  const priceNote = quote.pricePending
    ? 'Inspection / on-request pricing'
    : `CRM ₹${quote.offerPrice} excl. GST`;
  const leadNote = tracking?.leadSource ? ` · Lead: ${tracking.leadSource}` : '';
  const serviceLabel =
    quote.serviceTypeLabel ||
    pestTypes.map((p) => PEST_SERVICE_LABELS[p] || p).join(', ');

  const payload = {
    full_name: name,
    mobile: cleanPhone,
    service_type: serviceLabel,
    package_tier: quote.packageTier,
    property_type: propertyType,
    bhk_size: bhkSize || '',
    address,
    full_address: address,
    city,
    booking_type: bookingType as 'one_time' | 'amc',
    pricing_rate_id: quote.pricePending ? null : quote.pricingRateId,
    pricing_rate_ids: quote.pricePending
      ? []
      : quote.matchedRates.map((rate) => rate.id).filter((id) => Number.isInteger(id)),
    price_confirmation_pending: quote.pricePending,
    booking_date: preferredDate,
    booking_time: bookingTime24,
    timezone: 'Asia/Kolkata',
    time_slot: preferredTime,
    notes: `Website booking · Home (Residential) · ${bhkSize || '—'} · ${qualityLabel} · ${planLabel} · ${preferredTime} · ${priceNote}${leadNote}`,
    otp_verification_token: token,
    booking_session_id: getBookingSessionId(),
    inquiry_id: getStoredInquiryId(),
  };

  // Best-effort refresh of inquiry details before booking (never blocks booking).
  try {
    await silentUpsertWebsiteInquiry(formData, {
      ...tracking,
      leadSource: tracking?.leadSource || 'Website Booking Form',
    });
  } catch {
    // ignore — booking must proceed even if CRM upsert fails
  }

  const result = await customerBookingApi.createWebsiteBooking({
    ...payload,
    inquiry_id: getStoredInquiryId(),
  });
  if (result.success && result.data?.booking) {
    return {
      ok: true,
      message: result.data.message || 'Booking confirmed.',
      bookingId: result.data.booking.id,
      bookingCode: result.data.booking.code,
      priceConfirmationPending: Boolean(result.data.booking.price_confirmation_pending),
    };
  }

  return {
    ok: false,
    error: result.error || 'Failed to create booking',
    code: result.code,
  };
}

export async function submitQuoteForm(formData: Record<string, unknown>) {
  const cleanedName = sanitizePersonNameInput(String(formData.name || '')).trim();
  const nameErr = personNameValidationError(cleanedName, { required: true });
  if (nameErr) {
    return { ok: false, error: nameErr };
  }

  const inquiryData = crmApi.mapFormDataToInquiry(
    {
      ...(formData as Parameters<typeof crmApi.mapFormDataToInquiry>[0]),
      name: cleanedName,
    },
    'quote',
  );
  const validation = crmApi.validateInquiryData(inquiryData);
  if (!validation.isValid) {
    const firstError = Object.values(validation.errors)[0];
    return { ok: false, error: firstError || 'Please check your form' };
  }

  const crmResult = await crmApi.submitInquiry(inquiryData);
  if (crmResult.success) {
    return {
      ok: true,
      message: 'Quote request submitted successfully! We will contact you soon.',
    };
  }

  return {
    ok: false,
    error: crmResult.error || 'Failed to submit quote request',
  };
}

const SERVICES_CALLBACK_PEST_LABELS: Record<string, string> = {
  Cockroach: 'Cockroach Control',
  Rodent: 'Rodent Control',
  Termite: 'Termite Control',
  Mosquito: 'Mosquito Control',
  'Bed bugs': 'Bed Bug Control',
  'Wood borer': 'Wood Borer Control',
};

export type CallbackLeadInput = {
  phone: string;
  pest: string;
  city?: string;
  leadSource?: string;
  pageLabel?: string;
};

function buildServicesCallbackInquiry(input: CallbackLeadInput) {
  const cleanPhone = String(input.phone || '').replace(/\D/g, '');
  const pest = String(input.pest || '').trim() || 'General';
  const city = String(input.city || 'Mumbai').trim() || 'Mumbai';
  const leadSource = input.leadSource || 'Services Callback Form';
  const pageLabel = input.pageLabel || 'Services page';
  const serviceInterest =
    SERVICES_CALLBACK_PEST_LABELS[pest] || `${pest} Control`;
  const utm = readUtmParams();
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href.split('#')[0] : undefined;

  return {
    name: 'Website Callback',
    mobile: cleanPhone,
    city,
    state: 'Maharashtra',
    service_interest: serviceInterest,
    message: `Free call-back request from ${pageLabel}. Pest: ${pest}. Phone: +91 ${cleanPhone}. City: ${city}.`,
    pest_problems: pest.toLowerCase(),
    premise_type: 'residential',
    is_inspection_required: false,
    service_frequency: 'one-time',
    remark: `Lead source: ${leadSource}`,
    booking_session_id: getBookingSessionId(),
    page_url: pageUrl,
    ...utm,
  };
}

/**
 * Silent Website Lead upsert from the services callback form.
 * Fires as soon as mobile is a valid 10-digit number so CRM captures the lead
 * even if the customer never taps “Get My Free Call Back”.
 */
export async function silentUpsertServicesCallback(
  input: CallbackLeadInput,
): Promise<{ ok: true; inquiryId: number } | { ok: false }> {
  try {
    const cleanPhone = String(input.phone || '').replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      return { ok: false };
    }

    const inquiryData = buildServicesCallbackInquiry({
      ...input,
      phone: cleanPhone,
    });
    const result = await crmApi.upsertWebsiteInquiry(inquiryData);
    if (result.success && result.data?.id) {
      setStoredInquiryId(result.data.id);
      return { ok: true, inquiryId: result.data.id };
    }
    return { ok: false };
  } catch {
    return { ok: false };
  }
}

/**
 * Services-page “Get My Free Call Back” — creates/updates a Website Inquiry in CRM.
 */
export async function submitServicesCallbackForm(
  input: CallbackLeadInput,
): Promise<{ ok: true; inquiryId?: number } | { ok: false; error: string }> {
  const cleanPhone = String(input.phone || '').replace(/\D/g, '');
  if (cleanPhone.length !== 10) {
    return { ok: false, error: 'Please enter a 10-digit mobile number.' };
  }

  const inquiryData = buildServicesCallbackInquiry({
    ...input,
    phone: cleanPhone,
  });

  const validation = crmApi.validateInquiryData(inquiryData);
  if (!validation.isValid) {
    const firstError = Object.values(validation.errors)[0];
    return { ok: false, error: firstError || 'Please check your form' };
  }

  // Prefer upsert so a prior silent 10-digit capture updates the same lead.
  const crmResult = await crmApi.upsertWebsiteInquiry(inquiryData);
  if (crmResult.success) {
    if (crmResult.data?.id) {
      setStoredInquiryId(crmResult.data.id);
    }
    return { ok: true, inquiryId: crmResult.data?.id };
  }

  // Fallback create if upsert endpoint is unavailable.
  const created = await crmApi.submitInquiry(inquiryData);
  if (created.success) {
    if (created.data?.id) {
      setStoredInquiryId(created.data.id);
    }
    return { ok: true, inquiryId: created.data?.id };
  }

  return {
    ok: false,
    error:
      crmResult.error ||
      created.error ||
      'Failed to submit call-back request',
  };
}
