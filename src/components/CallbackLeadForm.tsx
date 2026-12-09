import { FormEvent, useCallback, useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  isValidBookingMobile,
  silentUpsertServicesCallback,
  submitServicesCallbackForm,
} from '@/services/formSubmit';
import { rotateBookingSession } from '@/utils/bookingSession';
import './callbackLeadForm.css';

export const CALLBACK_PESTS = [
  'Cockroach',
  'Rodent',
  'Termite',
  'Mosquito',
  'Bed bugs',
  'Wood borer',
] as const;

export type CallbackPest = (typeof CALLBACK_PESTS)[number];

export type CallbackLeadFormProps = {
  /** CRM lead source label */
  leadSource?: string;
  /** City for the website inquiry */
  defaultCity?: string;
  /** Pre-selected pest chip (must match CALLBACK_PESTS) */
  defaultPest?: CallbackPest;
  /** Human page label used in CRM message */
  pageLabel?: string;
  /** DOM id for the form shell (anchor targets) */
  formId?: string;
  className?: string;
  /**
   * When set (e.g. `pune`), thank-you URL includes `ads=<value>` so Google Ads
   * conversion fires only for that landing-page campaign.
   */
  adsConversionSource?: string;
};

/**
 * Compact white callback card: pest pills + mobile + Call back request.
 * Silent CRM upsert on 10-digit entry; thank-you redirect on submit.
 */
export default function CallbackLeadForm({
  leadSource = 'Callback Lead Form',
  defaultCity = 'Mumbai',
  defaultPest = 'Cockroach',
  pageLabel = 'Website',
  formId = 'free-quote',
  className = '',
  adsConversionSource,
}: CallbackLeadFormProps) {
  const navigate = useNavigate();
  const pestLabelId = useId();
  const phoneInputId = useId();
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedPest, setSelectedPest] = useState<string>(defaultPest);
  const [phone, setPhone] = useState('');
  const inquiryInFlightRef = useRef(false);
  const lastInquiryFingerprintRef = useRef('');
  const pendingInquiryRef = useRef<{ phone: string; pest: string } | null>(null);
  const selectedPestRef = useRef(selectedPest);
  const phoneRef = useRef(phone);
  selectedPestRef.current = selectedPest;
  phoneRef.current = phone;

  const leadMeta = {
    city: defaultCity,
    leadSource,
    pageLabel,
  };

  useEffect(() => {
    rotateBookingSession();
    lastInquiryFingerprintRef.current = '';
    pendingInquiryRef.current = null;
    inquiryInFlightRef.current = false;
  }, []);

  const queueSilentInquiry = useCallback(
    (nextPhone: string, nextPest: string) => {
      if (!isValidBookingMobile(nextPhone)) return;

      const fingerprint = `${nextPhone}|${nextPest}|${defaultCity}|${leadSource}`;
      if (fingerprint === lastInquiryFingerprintRef.current) return;

      if (inquiryInFlightRef.current) {
        pendingInquiryRef.current = { phone: nextPhone, pest: nextPest };
        return;
      }

      inquiryInFlightRef.current = true;
      pendingInquiryRef.current = null;
      void silentUpsertServicesCallback({
        phone: nextPhone,
        pest: nextPest,
        ...leadMeta,
      })
        .then((res) => {
          if (res.ok) {
            lastInquiryFingerprintRef.current = fingerprint;
          }
        })
        .finally(() => {
          inquiryInFlightRef.current = false;
          const pending = pendingInquiryRef.current;
          if (pending) {
            pendingInquiryRef.current = null;
            queueSilentInquiry(pending.phone, pending.pest);
          }
        });
    },
    [defaultCity, leadSource, pageLabel],
  );

  useEffect(() => {
    if (!isValidBookingMobile(phone)) return undefined;
    const timer = window.setTimeout(() => {
      queueSilentInquiry(phoneRef.current, selectedPestRef.current);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [phone, queueSilentInquiry]);

  useEffect(() => {
    if (!isValidBookingMobile(phone)) return undefined;
    const timer = window.setTimeout(() => {
      queueSilentInquiry(phoneRef.current, selectedPestRef.current);
    }, 600);
    return () => window.clearTimeout(timer);
  }, [selectedPest, phone, queueSilentInquiry]);

  const handlePhoneChange = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    const prevDigits = phone;
    setPhone(digits);
    setFormError('');

    if (
      isValidBookingMobile(prevDigits) &&
      isValidBookingMobile(digits) &&
      prevDigits !== digits
    ) {
      rotateBookingSession();
      lastInquiryFingerprintRef.current = '';
    } else if (isValidBookingMobile(prevDigits) && digits.length === 0) {
      rotateBookingSession();
      lastInquiryFingerprintRef.current = '';
    } else if (!isValidBookingMobile(digits)) {
      lastInquiryFingerprintRef.current = '';
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const cleanPhone = phone.replace(/\D/g, '');
    const pest = selectedPest;

    if (cleanPhone.length !== 10) {
      setFormError('Please enter a 10-digit mobile number.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);
    try {
      const result = await submitServicesCallbackForm({
        phone: cleanPhone,
        pest,
        ...leadMeta,
      });
      if (!result.ok) {
        setFormError(result.error || 'Failed to submit. Please try again.');
        return;
      }
      const thankYouParams = new URLSearchParams({
        lead: 'callback',
        pest,
      });
      if (adsConversionSource) {
        thankYouParams.set('ads', adsConversionSource);
      }
      navigate(`/thank-you/?${thankYouParams.toString()}`, {
        replace: true,
      });
    } catch {
      setFormError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      id={formId}
      className={`callback-lead-form ${className}`.trim()}
      noValidate
      onSubmit={handleSubmit}
    >
      <p className="callback-lead-label" id={pestLabelId}>
        What is the problem?
      </p>
      <div
        className="callback-lead-pest-grid"
        role="radiogroup"
        aria-labelledby={pestLabelId}
      >
        {CALLBACK_PESTS.map((pest) => (
          <button
            key={pest}
            type="button"
            role="radio"
            aria-checked={selectedPest === pest}
            className={`callback-lead-chip${selectedPest === pest ? ' is-selected' : ''}`}
            onClick={() => setSelectedPest(pest)}
          >
            {pest}
          </button>
        ))}
      </div>
      <input type="hidden" name="pest" value={selectedPest} />

      <label className="callback-lead-label" htmlFor={phoneInputId}>
        Mobile number
      </label>
      <div className="callback-lead-phone-row">
        <span className="callback-lead-cc" aria-hidden="true">
          +91
        </span>
        <input
          id={phoneInputId}
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="10-digit number"
          maxLength={10}
          value={phone}
          required
          onChange={(event) => handlePhoneChange(event.target.value)}
          onBlur={() => {
            if (isValidBookingMobile(phoneRef.current)) {
              queueSilentInquiry(phoneRef.current, selectedPestRef.current);
            }
          }}
        />
      </div>

      <button className="callback-lead-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting…' : 'Call back request'}
      </button>
      {formError ? <p className="callback-lead-error">{formError}</p> : null}
      <p className="callback-lead-fine">We only call about your booking. No spam.</p>
    </form>
  );
}
