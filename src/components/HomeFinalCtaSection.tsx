import { BUSINESS, DEFAULT_WHATSAPP_MESSAGE, whatsAppUrl } from '@/config/business';

export default function HomeFinalCtaSection() {
  return (
    <section className="home-final-cta" aria-labelledby="home-final-cta-heading">
      <div className="home-final-cta-inner">
        <h2 id="home-final-cta-heading" className="home-final-cta-title">
          A Pest-Free Home Starts Today
        </h2>
        <p className="home-final-cta-sub">
          Book in 60 seconds or talk to our team now.
        </p>
        <div className="home-final-cta-actions">
          <a className="home-final-cta-primary" href="/book-now/">
            Book Now <span aria-hidden="true">→</span>
          </a>
          <a className="home-final-cta-secondary" href={`tel:${BUSINESS.phoneTel}`}>
            Call {BUSINESS.phoneDisplay}
          </a>
          <a
            className="home-final-cta-secondary"
            href={whatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
