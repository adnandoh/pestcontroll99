import AppImage from '@/components/AppImage';
import { BUSINESS, whatsAppUrl } from '@/config/business';
import type { ReactNode } from 'react';

const HERO_MEDIA = {
  src: '/images/pest-control-technician-hero.webp',
  width: 1600,
  height: 900,
} as const;

type HomeBookingHeroProps = {
  form: ReactNode;
  afterForm?: ReactNode;
  eyebrow?: string;
  title?: ReactNode;
  lead?: string;
  trustItems?: { icon: string; text: string }[];
  headingId?: string;
  whatsAppMessage?: string;
};

const DEFAULT_TRUST_ITEMS = [
  { icon: '★', text: `${BUSINESS.aggregateRating.ratingValue} · ${BUSINESS.aggregateRating.reviewCount}+ Google reviews` },
  { icon: '✓', text: '365-day warranty' },
  { icon: '✓', text: 'Same-day service' },
  { icon: '✓', text: '₹0 hidden charge' },
];

/**
 * Figma split home hero: marketing column left, booking form right.
 * Form node is passed in unchanged — do not restyle HomeQuoteForm here.
 */
export default function HomeBookingHero({
  form,
  afterForm,
  eyebrow = 'Licensed pest control · Mumbai · Navi Mumbai · Thane · Pune',
  title = 'Pest Control in Mumbai, Navi Mumbai, Thane & Pune',
  lead = 'Same-day visits by licensed technicians. Herbal and odourless-gel options that are safe for kids and pets, a 365-day warranty and upfront pricing with no hidden charges.',
  trustItems = DEFAULT_TRUST_ITEMS,
  headingId = 'home-split-heading',
  whatsAppMessage = 'Hi Pest Control 99, I want to book a service.',
}: HomeBookingHeroProps) {
  return (
    <section className="home-split-hero" aria-labelledby={headingId}>
      <div className="home-split-inner">
        <div className="home-split-left">
          <p className="home-split-eyebrow">{eyebrow}</p>

          <h1 id={headingId} className="home-split-title">
            {title}
          </h1>

          <p className="home-split-lead">{lead}</p>

          <div className="home-split-actions">
            <a href="#get-quote" className="home-split-btn home-split-btn-primary">
              Get Free Quote <span aria-hidden="true">→</span>
            </a>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="home-split-btn home-split-btn-call"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={whatsAppUrl(whatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="home-split-btn home-split-btn-wa"
            >
              <svg viewBox="0 0 24 24" className="home-split-wa-icon" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"
                />
              </svg>
              WhatsApp
            </a>
          </div>

          <ul className="home-split-trust">
            {trustItems.map((item) => (
              <li key={item.text}>
                <span aria-hidden="true">{item.icon}</span>
                {item.text}
              </li>
            ))}
          </ul>

          <div className="home-split-photo">
            <AppImage
              src={HERO_MEDIA.src}
              alt={`${BUSINESS.brandName} licensed technician treating a home`}
              width={HERO_MEDIA.width}
              height={HERO_MEDIA.height}
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="home-split-photo-img"
            />
          </div>
        </div>

        <div id="get-quote" className="home-split-right home-booking-app">
          <div className="home-split-form-shell">{form}</div>
        </div>

        {afterForm ? <div className="home-split-after-form">{afterForm}</div> : null}
      </div>
    </section>
  );
}
