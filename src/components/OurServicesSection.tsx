import { Link } from 'react-router-dom';
import { BUSINESS, whatsAppUrl } from '@/config/business';

type OfferService = {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
  /** Lowest published brochure rate; omit when not listed. */
  fromPrice?: number;
};

/** Starting prices from Mumbai brochure rate card (excl. GST). */
const OFFER_SERVICES: OfferService[] = [
  {
    id: 'cockroach',
    title: 'Cockroach & Ant Control',
    description: 'Gel and spray treatment for kitchens, bathrooms and drains.',
    href: '/services/cockroach-pest-control',
    image: '/images/home-offer/offer-cockroach.webp',
    alt: 'Cockroach and ants — pest control service',
    fromPrice: 1000,
  },
  {
    id: 'bedbug',
    title: 'Bed Bug Control',
    description: 'Mattress, sofa and crack-and-crevice treatment.',
    href: '/services/bed-bug-pest-control',
    image: '/images/home-offer/offer-bedbug.webp',
    alt: 'Bed bugs — pest control service',
    fromPrice: 2000,
  },
  {
    id: 'termite',
    title: 'Termite Control',
    description: 'Pre- and post-construction anti-termite treatment.',
    href: '/services/termite-pest-control',
    image: '/images/home-offer/offer-termite.webp',
    alt: 'Termites on wood — pest control service',
    fromPrice: 2000,
  },
  {
    id: 'rodent',
    title: 'Rodent Control',
    description: 'Proofing, trapping and baiting for homes and offices.',
    href: '/services/rodent-pest-control',
    image: '/images/home-offer/offer-rodent.webp',
    alt: 'Rodent — pest control service',
    fromPrice: 1000,
  },
  {
    id: 'mosquito',
    title: 'Mosquito Control',
    description: 'Fogging and larvicide for homes, societies and sites.',
    href: '/services/mosquito-pest-control',
    image: '/images/home-offer/offer-mosquito.webp',
    alt: 'Mosquito — pest control service',
    fromPrice: 800,
  },
  {
    id: 'woodborer',
    title: 'Wood Borer Control',
    description: 'Furniture, doors and wood-structure treatment.',
    href: '/services/wood-borer-control',
    image: '/images/home-offer/offer-woodborer.webp',
    alt: 'Wood borer beetle — pest control service',
    fromPrice: 1500,
  },
];

function formatFromPrice(amount: number): string {
  return `From ₹${amount.toLocaleString('en-IN')}`;
}

const WA_PHOTO_MESSAGE = `Hello ${BUSINESS.brandName}, I can share a photo of the pest — please help identify it and suggest the right treatment.`;

export default function OurServicesSection() {
  return (
    <section className="home-offer" aria-labelledby="home-offer-heading">
      <div className="home-offer-inner">
        <header className="home-offer-header">
          <h2 id="home-offer-heading" className="home-offer-title">
            Pest Control Services We Offer
          </h2>
          <p className="home-offer-sub">
            Pick your pest to see the treatment, safety information and pricing.
          </p>
        </header>

        <div className="home-offer-grid">
          {OFFER_SERVICES.map((service) => (
            <article key={service.id} className="home-offer-card">
              <Link to={service.href} className="home-offer-media" tabIndex={-1} aria-hidden="true">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                  width={480}
                  height={300}
                />
              </Link>
              <div className="home-offer-body">
                <h3 className="home-offer-card-title">
                  <Link to={service.href}>{service.title}</Link>
                </h3>
                <p className="home-offer-card-desc">{service.description}</p>
                <div className="home-offer-meta">
                  <span className="home-offer-price">
                    {service.fromPrice != null
                      ? formatFromPrice(service.fromPrice)
                      : 'Get quote'}
                  </span>
                  <Link to={service.href} className="home-offer-view">
                    View service <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}

          <aside className="home-offer-cta" aria-label="WhatsApp pest identification">
            <p className="home-offer-cta-text">
              Not sure what you&apos;re dealing with? Send a photo on WhatsApp and
              we&apos;ll identify the pest and suggest the right treatment.
            </p>
            <a
              className="home-offer-cta-btn"
              href={whatsAppUrl(WA_PHOTO_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send photo on WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
