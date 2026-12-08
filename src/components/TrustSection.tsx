import { useCallback, useEffect, useRef, useState } from 'react';
import { BUSINESS } from '@/config/business';
import { GOOGLE_RATING_SUMMARY, GOOGLE_REVIEWS } from '@/config/googleReviews';

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/search/?api=1&query=Pest+Control+99+Andheri+West+Mumbai';

function GoogleLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function StarRating({ rating }: { rating: number }) {
  const filled = Math.round(rating);

  return (
    <div className="home-reviews-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={i < filled ? 'is-filled' : ''}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/** Infer a short service label from the customer’s own review wording. */
function serviceTagFromText(text: string): string | null {
  const lower = text.toLowerCase();
  if (lower.includes('cockroach') || lower.includes('roach')) return 'Cockroach';
  if (lower.includes('bed bug')) return 'Bed bugs';
  if (lower.includes('termite')) return 'Termite';
  if (lower.includes('mosquito')) return 'Mosquito';
  if (lower.includes('rat') || lower.includes('rodent')) return 'Rodent';
  if (lower.includes('wood borer') || lower.includes('borer')) return 'Wood borer';
  return null;
}

function ReviewCard({ review }: { review: (typeof GOOGLE_REVIEWS)[number] }) {
  const initial = review.name.charAt(0).toUpperCase();
  const serviceTag = serviceTagFromText(review.text);

  return (
    <article className="home-reviews-card">
      <div className="home-reviews-card-top">
        <div
          className="home-reviews-avatar"
          style={{ backgroundColor: review.avatarColor }}
          aria-hidden="true"
        >
          {initial}
        </div>
        <div className="home-reviews-meta">
          <p className="home-reviews-name">{review.name}</p>
          <p className="home-reviews-loc">
            {review.location}
            <span aria-hidden="true"> · </span>
            {review.date}
            {serviceTag ? (
              <>
                <span aria-hidden="true"> · </span>
                {serviceTag}
              </>
            ) : null}
          </p>
          <StarRating rating={review.rating} />
        </div>
      </div>
      <p className="home-reviews-text">{review.text}</p>
      <p className="home-reviews-posted">Posted on Google</p>
    </article>
  );
}

function getSlidesPerView(width: number) {
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={direction === 'left' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
      />
    </svg>
  );
}

function ReviewsSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);

  const maxIndex = Math.max(0, GOOGLE_REVIEWS.length - slidesPerView);

  useEffect(() => {
    const updateSlidesPerView = () => {
      setSlidesPerView(getSlidesPerView(window.innerWidth));
    };

    updateSlidesPerView();
    window.addEventListener('resize', updateSlidesPerView);
    return () => window.removeEventListener('resize', updateSlidesPerView);
  }, []);

  useEffect(() => {
    setActiveIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, maxIndex));
      const track = trackRef.current;
      const slide = track?.children[clamped] as HTMLElement | undefined;

      if (slide) {
        slide.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      }

      setActiveIndex(clamped);
    },
    [maxIndex],
  );

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const scrollLeft = track.scrollLeft;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, index) => {
      const element = child as HTMLElement;
      const distance = Math.abs(element.offsetLeft - scrollLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(Math.min(closestIndex, maxIndex));
  }, [maxIndex]);

  return (
    <div className="home-reviews-slider">
      <div className="home-reviews-slider-row">
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          className="home-reviews-nav home-reviews-nav-desktop"
          aria-label="Previous review"
        >
          <ChevronIcon direction="left" />
        </button>

        <div className="home-reviews-track-wrap">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="home-reviews-track"
            aria-label="Client testimonials carousel"
          >
            {GOOGLE_REVIEWS.map((review) => (
              <div key={review.id} className="home-reviews-slide">
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex >= maxIndex}
          className="home-reviews-nav home-reviews-nav-desktop"
          aria-label="Next review"
        >
          <ChevronIcon direction="right" />
        </button>
      </div>

      <div className="home-reviews-pager">
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          className="home-reviews-nav home-reviews-nav-mobile"
          aria-label="Previous review"
        >
          <ChevronIcon direction="left" />
        </button>
        <p className="home-reviews-page-count">
          {activeIndex + 1} / {GOOGLE_REVIEWS.length}
        </p>
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex >= maxIndex}
          className="home-reviews-nav home-reviews-nav-mobile"
          aria-label="Next review"
        >
          <ChevronIcon direction="right" />
        </button>
      </div>
    </div>
  );
}

export default function TrustSection() {
  return (
    <section className="home-reviews" aria-labelledby="home-reviews-heading">
      <div className="home-reviews-inner">
        <header className="home-reviews-header">
          <h2 id="home-reviews-heading" className="home-reviews-title">
            Client Testimonials
          </h2>
          <p className="home-reviews-sub">
            Real feedback from customers across Mumbai, Thane, Navi Mumbai,
            Lonavala &amp; Pune.
          </p>
        </header>

        <div className="home-reviews-banner">
          <div className="home-reviews-banner-brand">
            <GoogleLogo className="h-8 w-8" />
            <p className="home-reviews-banner-label">
              Google Reviews · {BUSINESS.brandName}
            </p>
          </div>
          <div className="home-reviews-banner-score">
            <p className="home-reviews-banner-rating">{GOOGLE_RATING_SUMMARY.rating}</p>
            <div>
              <StarRating rating={Number(GOOGLE_RATING_SUMMARY.rating)} />
              <p className="home-reviews-banner-count">
                {GOOGLE_RATING_SUMMARY.reviewCount}+ reviews
              </p>
            </div>
          </div>
          <a
            className="home-reviews-banner-cta"
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read all on Google <span aria-hidden="true">→</span>
          </a>
        </div>

        <ReviewsSlider />
      </div>
    </section>
  );
}
