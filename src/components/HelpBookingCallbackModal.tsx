import { useCallback, useEffect, useId, useState } from 'react';
import { crmApi } from '@/services/crmApi';
import { fireGoogleAdsLeadConversion } from '@/utils/googleAdsConversion';
import './helpBookingCallbackModal.css';

const DEFAULT_STORAGE_KEY = 'pc99_help_callback_shown_home';
/** Auto-open delay for home and Pune booking pages. */
const AUTO_SHOW_MS = 5000;

type HelpBookingCallbackModalProps = {
  /** Delay before auto-open on first visit this session (default 5s). */
  delayMs?: number;
  /** City saved on the CRM lead (default Mumbai). */
  city?: string;
  /** Page named in the CRM lead message (default homepage). */
  pageLabel?: string;
  /** Lead source saved in the CRM remark. */
  leadSource?: string;
  /** Fire the Google Ads lead conversion after a successful submit. */
  trackAdsConversion?: boolean;
  /**
   * Session key for “already shown/closed”.
   * Keep home and Pune separate so closing one does not block the other.
   */
  storageKey?: string;
};

export const OPEN_HELP_CALLBACK_EVENT = 'pc99-open-help-callback';

/** Open the help/callback modal from elsewhere (e.g. booking form link). */
export function openHelpBookingCallbackModal() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_HELP_CALLBACK_EVENT));
}

/**
 * Centered “Need help booking pest control?” lead popup.
 * Auto-opens once per browser session after `delayMs`.
 */
export default function HelpBookingCallbackModal({
  delayMs = AUTO_SHOW_MS,
  city = 'Mumbai',
  pageLabel = 'homepage',
  leadSource = 'Homepage Callback Popup',
  trackAdsConversion = false,
  storageKey = DEFAULT_STORAGE_KEY,
}: HelpBookingCallbackModalProps) {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    setSubmitted(false);
    setError('');
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch {
      /* ignore */
    }
  }, [storageKey]);

  const openModal = useCallback(() => {
    setOpen(true);
    setSubmitted(false);
    setError('');
  }, []);

  useEffect(() => {
    const onOpen = () => openModal();
    window.addEventListener(OPEN_HELP_CALLBACK_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_HELP_CALLBACK_EVENT, onOpen);
  }, [openModal]);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(storageKey) === '1';
    } catch {
      dismissed = false;
    }
    if (dismissed) return;

    let timer: number | undefined;
    let cancelled = false;
    let typingDeferCount = 0;
    let onVisible: (() => void) | undefined;

    const tryOpen = () => {
      if (cancelled) return;
      // Tab in background: open when the user returns.
      if (document.hidden) {
        onVisible = () => {
          if (onVisible) {
            document.removeEventListener('visibilitychange', onVisible);
            onVisible = undefined;
          }
          if (!cancelled) tryOpen();
        };
        document.addEventListener('visibilitychange', onVisible);
        return;
      }
      // If the user is typing in the booking form, wait briefly — then show anyway.
      const active = document.activeElement;
      if (
        typingDeferCount < 1 &&
        active instanceof HTMLElement &&
        active.closest('.pc-book, .home-booking-app, #get-quote')
      ) {
        typingDeferCount += 1;
        timer = window.setTimeout(tryOpen, 2000);
        return;
      }
      openModal();
    };

    timer = window.setTimeout(tryOpen, delayMs);

    return () => {
      cancelled = true;
      if (timer != null) window.clearTimeout(timer);
      if (onVisible) document.removeEventListener('visibilitychange', onVisible);
    };
  }, [delayMs, openModal, storageKey]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const digits = mobile.replace(/\D/g, '').slice(0, 10);

  const handleContinueBooking = () => {
    close();
    const target =
      document.getElementById('get-quote') ||
      document.querySelector<HTMLElement>('.pc-book, .home-booking-app');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      const phoneInput = document.querySelector<HTMLInputElement>(
        '.pc-book input[type="tel"], .pc-book input[name="phone"], .pc-field input',
      );
      phoneInput?.focus();
    }, 350);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (digits.length !== 10) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }

    setSubmitting(true);
    try {
      const result = await crmApi.submitInquiry({
        name: 'Callback Request',
        mobile: digits,
        city,
        service_interest: 'Callback Request — Pest Control',
        message: `Customer requested a callback from the ${pageLabel} “Need help booking pest control?” popup. Please call back about this pest control enquiry.`,
        remark: `Lead source: ${leadSource}`,
        page_url: typeof window !== 'undefined' ? window.location.href : undefined,
      });

      if (!result.success) {
        setError(result.error || 'Could not submit. Please try again.');
        return;
      }

      setSubmitted(true);
      if (trackAdsConversion) {
        fireGoogleAdsLeadConversion({
          analyticsEventName: 'pune_callback_submit',
          eventCategory: 'lead',
        });
      }
      window.setTimeout(() => {
        close();
      }, 1800);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="pc-help-callback" role="presentation">
      <button
        type="button"
        className="pc-help-callback-backdrop"
        aria-label="Close"
        onClick={close}
      />
      <div
        className="pc-help-callback-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          type="button"
          className="pc-help-callback-close"
          aria-label="Close popup"
          onClick={close}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {submitted ? (
          <div className="pc-help-callback-success">
            <h2 id={titleId}>Request received</h2>
            <p>We&apos;ll call you shortly about this pest control enquiry.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pc-help-callback-form" noValidate>
            <h2 id={titleId}>Need help booking pest control?</h2>
            <p className="pc-help-callback-sub">
              Our team can help you choose a treatment and book a visit.
            </p>

            <label className="pc-help-callback-label" htmlFor="pc-help-mobile">
              Mobile number
            </label>
            <div className={`pc-help-callback-phone${error ? ' is-invalid' : ''}`}>
              <span className="pc-help-callback-cc" aria-hidden="true">
                +91
              </span>
              <input
                id="pc-help-mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="Enter 10-digit mobile number"
                value={digits}
                onChange={(e) => {
                  setMobile(e.target.value.replace(/\D/g, '').slice(0, 10));
                  if (error) setError('');
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'pc-help-mobile-err' : undefined}
              />
            </div>
            {error ? (
              <p id="pc-help-mobile-err" className="pc-help-callback-error">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="pc-help-callback-submit"
              disabled={submitting}
            >
              {submitting ? 'Sending…' : 'Request a Callback'}
            </button>

            <p className="pc-help-callback-note">
              We&apos;ll call you about this pest control enquiry.
            </p>

            <button
              type="button"
              className="pc-help-callback-continue"
              onClick={handleContinueBooking}
            >
              Continue Booking
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
