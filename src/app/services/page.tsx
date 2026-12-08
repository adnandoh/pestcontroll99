import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageMeta from '@/components/PageMeta';
import { BUSINESS, whatsAppUrl } from '@/config/business';
import {
  isValidBookingMobile,
  silentUpsertServicesCallback,
  submitServicesCallbackForm,
} from '@/services/formSubmit';
import { rotateBookingSession } from '@/utils/bookingSession';
import './servicesLanding.css';

/** CRM Cockroach Standard + Bed Bugs + Termite Spot (excl GST), one-time. */
const PRICING_ROWS = [
  { size: '1RK / 1BHK', cockroach: 1000, bedBugs: 2000, termite: 2500 },
  { size: '2BHK', cockroach: 1600, bedBugs: 3000, termite: 3200 },
  { size: '3BHK', cockroach: 1900, bedBugs: 3500, termite: 3800 },
  { size: '4BHK / Villa', cockroach: 2300, bedBugs: 4000, termite: 4200 },
] as const;

const SERVICES = [
  {
    icon: '🪳',
    title: 'Cockroach & Ant Control',
    description:
      'Gel and spray treatment for kitchens, bathrooms and drains, with a Premium odourless option.',
    fromPrice: 1000,
    href: '/services/cockroach-pest-control/',
  },
  {
    icon: '🛏️',
    title: 'Bed Bug Control',
    description:
      'Mattress, sofa and crack-and-crevice treatment to stop the infestation at its source.',
    fromPrice: 2000,
    href: '/services/bed-bug-pest-control/',
  },
  {
    icon: '🐜',
    title: 'Termite Control',
    description: 'Pre- and post-construction anti-termite treatment for homes and offices.',
    fromPrice: 2500,
    href: '/services/termite-pest-control/',
  },
  {
    icon: '🐀',
    title: 'Rodent Control',
    description: 'Entry-point proofing, trapping and baiting for flats, offices and godowns.',
    fromPrice: 1000,
    href: '/services/rodent-pest-control/',
  },
  {
    icon: '🦟',
    title: 'Mosquito Control',
    description: 'Fogging and larvicide for homes, societies and construction sites.',
    fromPrice: 800,
    href: '/services/mosquito-pest-control/',
  },
  {
    icon: '🪵',
    title: 'Wood Borer Control',
    description: 'Furniture and wood-structure treatment for homes and offices.',
    fromPrice: 1500,
    href: '/services/wood-borer-control/',
  },
] as const;

const STEPS = [
  {
    title: 'Book in 60 seconds',
    description: 'Use the form, call or WhatsApp. Choose pest, home size and slot.',
  },
  {
    title: 'Inspection & upfront price',
    description: 'We confirm the infestation and the final price before starting.',
  },
  {
    title: 'Licensed treatment',
    description: 'ID-verified technicians with PPE apply the treatment you chose.',
  },
  {
    title: 'Warranty & follow-up',
    description:
      'You get a service report, a 365-day warranty and a free re-visit if pests return.',
  },
] as const;

const STATS = [
  { value: '365', label: 'Day Warranty' },
  { value: 'Herbal', label: '& Gel Options' },
  { value: 'Same', label: 'Day Response' },
  { value: '₹0', label: 'Hidden Charges' },
] as const;

const AREAS = [
  {
    title: 'Mumbai',
    places: [
      'Andheri',
      'Borivali',
      'Kandivali',
      'Malad',
      'Goregaon',
      'Santacruz',
      'Vile Parle',
      'Bandra',
      'Dadar',
      'Chembur',
      'Ghatkopar',
      'Mulund',
      'Worli',
      'Powai',
      'Wadala',
      'Kurla',
    ],
  },
  {
    title: 'Navi Mumbai',
    places: [
      'Vashi',
      'Nerul',
      'Kharghar',
      'Airoli',
      'Belapur',
      'Seawoods',
      'Ghansoli',
      'Ulwe',
      'Panvel',
      'Kamothe',
      'Taloja',
    ],
  },
  {
    title: 'Thane & beyond',
    places: [
      'Thane',
      'Mira Road',
      'Bhayandar',
      'Vasai',
      'Virar',
      'Kalyan',
      'Dombivli',
      'Mumbra',
      'Diva',
      'Ambernath',
      'Ulhasnagar',
      'Badlapur',
    ],
  },
  {
    title: 'Pune & Lonavala',
    places: ['Pune', 'Lonavala', 'Khandala', 'Khopoli'],
  },
] as const;

const REVIEWS = [
  {
    name: 'Annu Shah',
    place: 'Mumbai',
    quote:
      'Pest Control 99 did a great job at my place. They took care of my cockroach issue quickly. The technician was friendly and explained everything well.',
  },
  {
    name: 'Toral Mayani',
    place: 'Mumbai',
    quote:
      'Loved the service. Thank you so much for your prompt and immediate action — we had gone through a nightmare due to bed bugs but now had a peaceful sleep.',
  },
  {
    name: 'Arsalaan Shaikh',
    place: 'Mumbai',
    quote:
      'I had a rat problem in my office, and Pest Control 99 came to the rescue. They were professional and did a thorough job. No more sightings after their visit.',
  },
] as const;

const FAQS = [
  {
    q: 'How much does pest control cost in Mumbai?',
    a: 'Pest control in Mumbai starts from ₹1,000 for a 1RK Cockroach Standard treatment (excl. GST). The final price depends on the pest, home size and treatment type. You see the exact price before we start, with no hidden charges.',
  },
  {
    q: 'Is pest control safe for kids and pets?',
    a: 'Yes. We offer herbal and odourless-gel treatments suited to homes with children and pets. Our technician explains the product used, the safe re-entry time and any preparation needed before treatment begins.',
  },
  {
    q: 'Do you offer same-day pest control in Mumbai?',
    a: 'Yes. Same-day service is available across Mumbai, Navi Mumbai, Thane, Pune and Lonavala, subject to slot availability in your area. Submit the form, call or WhatsApp and we confirm the earliest visit.',
  },
  {
    q: 'What does the 365-day warranty cover?',
    a: 'If the treated pest returns during the warranty period, we revisit and re-treat at no extra cost. Full terms and exclusions are printed on your warranty card.',
  },
  {
    q: 'Do I need to empty my kitchen before treatment?',
    a: 'With the Standard spray and gel treatment, kitchen items need to be removed first. With the Premium odourless gel treatment, no kitchen item removal is needed, which makes it the easier option for busy homes.',
  },
  {
    q: 'How often should I get pest control done at home?',
    a: 'Most homes benefit from treatment every 3 to 6 months, or an Annual Maintenance Contract (AMC) for ongoing cover, especially through the monsoon when cockroaches, mosquitoes and termites are most active.',
  },
  {
    q: 'Which areas of Mumbai do you serve?',
    a: 'We serve Andheri, Borivali, Kandivali, Malad, Goregaon, Bandra, Dadar, Chembur, Ghatkopar, Mulund, Worli, Powai and more across Mumbai, plus Navi Mumbai, Thane, Pune and Lonavala.',
  },
  {
    q: 'Do you treat societies and offices as well as homes?',
    a: 'Yes. We treat flats, villas, housing societies and commercial premises. Society inspections are free, and commercial sites get a customised plan after a site visit.',
  },
] as const;

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function formatFromPrice(amount: number): string {
  return `From ${formatInr(amount)}`;
}

const QUOTE_PESTS = [
  'Cockroach',
  'Rodent',
  'Termite',
  'Mosquito',
  'Bed bugs',
  'Wood borer',
] as const;

export default function ServicesPage() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedPest, setSelectedPest] = useState<string>('Cockroach');
  const [phone, setPhone] = useState('');
  const inquiryInFlightRef = useRef(false);
  const lastInquiryFingerprintRef = useRef('');
  const pendingInquiryRef = useRef<{ phone: string; pest: string } | null>(null);
  const selectedPestRef = useRef(selectedPest);
  const phoneRef = useRef(phone);
  selectedPestRef.current = selectedPest;
  phoneRef.current = phone;

  // Fresh session per page visit so a new number creates + notifies again.
  useEffect(() => {
    rotateBookingSession();
    lastInquiryFingerprintRef.current = '';
    pendingInquiryRef.current = null;
    inquiryInFlightRef.current = false;
  }, []);

  const queueSilentInquiry = useCallback((nextPhone: string, nextPest: string) => {
    if (!isValidBookingMobile(nextPhone)) return;

    const fingerprint = `${nextPhone}|${nextPest}`;
    if (fingerprint === lastInquiryFingerprintRef.current) return;

    if (inquiryInFlightRef.current) {
      pendingInquiryRef.current = { phone: nextPhone, pest: nextPest };
      return;
    }

    inquiryInFlightRef.current = true;
    pendingInquiryRef.current = null;
    void silentUpsertServicesCallback({ phone: nextPhone, pest: nextPest })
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
  }, []);

  // Homepage pattern: as soon as mobile is 10 digits, capture the lead (~300ms).
  useEffect(() => {
    if (!isValidBookingMobile(phone)) return undefined;
    const timer = window.setTimeout(() => {
      queueSilentInquiry(phoneRef.current, selectedPestRef.current);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [phone, queueSilentInquiry]);

  // If pest changes after phone is valid, update the same session lead.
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

    // Same as homepage: new full number → rotate session so CRM creates again.
    if (
      isValidBookingMobile(prevDigits) &&
      isValidBookingMobile(digits) &&
      prevDigits !== digits
    ) {
      rotateBookingSession();
      lastInquiryFingerprintRef.current = '';
    } else if (
      isValidBookingMobile(prevDigits) &&
      digits.length === 0
    ) {
      rotateBookingSession();
      lastInquiryFingerprintRef.current = '';
    } else if (!isValidBookingMobile(digits)) {
      // Allow re-fire when they finish correcting a partial number.
      lastInquiryFingerprintRef.current = '';
    }
  };

  const handleQuoteSubmit = async (event: FormEvent<HTMLFormElement>) => {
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
      const result = await submitServicesCallbackForm({ phone: cleanPhone, pest });
      if (!result.ok) {
        setFormError(result.error || 'Failed to submit. Please try again.');
        return;
      }
      navigate(
        `/thank-you/?lead=callback&pest=${encodeURIComponent(pest)}`,
        { replace: true },
      );
    } catch {
      setFormError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="svc-lp">
      <PageMeta
        title="Pest Control Services in Mumbai | Same-Day, 365-Day Warranty"
        description="Licensed pest control services in Mumbai, Navi Mumbai, Thane & Pune. Same-day visits, herbal & odourless-gel options, 365-day warranty, upfront pricing."
        canonical="https://www.pestcontrol99.com/services/"
        ogUrl="https://www.pestcontrol99.com/services/"
      />

      <section className="svc-hero">
        <div className="svc-wrap svc-hg">
          <aside className="svc-quote-card" id="quote">
            <div className="svc-quote-badge">
              Google {BUSINESS.aggregateRating.ratingValue} ·{' '}
              {BUSINESS.aggregateRating.reviewCount}+ reviews
            </div>
            <h2 id="svc-quote-title" className="svc-quote-title">
              Pest control in Mumbai. At your door today.
            </h2>
            <p className="svc-quote-sub">
              From ₹1,000 · 365-day warranty · No hidden charges
            </p>

            <form
              className="svc-quote-panel"
              noValidate
              aria-labelledby="svc-quote-title"
              onSubmit={handleQuoteSubmit}
            >
              <p className="svc-quote-label" id="svc-pest-label">
                What is the problem?
              </p>
              <div
                className="svc-pest-grid"
                role="radiogroup"
                aria-labelledby="svc-pest-label"
              >
                {QUOTE_PESTS.map((pest) => (
                  <button
                    key={pest}
                    type="button"
                    role="radio"
                    aria-checked={selectedPest === pest}
                    className={`svc-pest-chip${selectedPest === pest ? ' is-selected' : ''}`}
                    onClick={() => setSelectedPest(pest)}
                  >
                    {pest}
                  </button>
                ))}
              </div>
              <input type="hidden" name="pest" value={selectedPest} />

              <label className="svc-quote-label" htmlFor="svc-phone">
                Mobile number
              </label>
              <div className="svc-phone-row">
                <span className="svc-phone-cc" aria-hidden="true">
                  +91
                </span>
                <input
                  id="svc-phone"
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

              <button
                className="svc-quote-submit"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting…' : 'Get My Free Call Back'}
              </button>
              {formError ? <p className="svc-form-error">{formError}</p> : null}
              <p className="svc-quote-fine">We only call about your booking. No spam.</p>
            </form>
          </aside>

          <div className="svc-hero-copy">
            <nav className="svc-crumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link> › Pest Control Services
            </nav>
            <span className="svc-chip">
              LICENSED PEST CONTROL · MUMBAI · NAVI MUMBAI · THANE · PUNE
            </span>
            <h1>Pest Control in Mumbai — Same-Day, Licensed, 365-Day Warranty</h1>
            <p className="svc-lead">
              Pest Control 99 treats cockroaches, bed bugs, termites, rodents and
              mosquitoes in Mumbai homes, societies and offices. Licensed
              technicians visit the same day with herbal and odourless-gel options
              that are safe for kids and pets.
            </p>
            <ul className="svc-ticks">
              <li>Same-day visit across Mumbai, Navi Mumbai, Thane &amp; Pune</li>
              <li>365-day warranty with a free re-visit</li>
              <li>Upfront price — ₹0 hidden charges</li>
            </ul>
            <div className="svc-cta">
              <a className="svc-btn" href="#quote">
                Get Free Quote →
              </a>
              <a className="svc-btn n" href={`tel:${BUSINESS.phoneTel}`}>
                Call now
              </a>
              <a
                className="svc-btn o"
                href={whatsAppUrl('Hi Pest Control 99, I want a free quote.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="svc-trust">
        <div className="svc-wrap">
          <span>
            ★ {BUSINESS.aggregateRating.ratingValue} ·{' '}
            {BUSINESS.aggregateRating.reviewCount}+ Google reviews
          </span>
          <span>✓ 365-day warranty</span>
          <span>✓ Licensed technicians</span>
          <span>✓ Same-day service</span>
          <span>✓ Upfront pricing</span>
        </div>
      </div>

      <section id="about">
        <div className="svc-wrap">
          <div className="svc-grid svc-g2" style={{ alignItems: 'start', gap: 44 }}>
            <div>
              <h2>What is Pest Control 99?</h2>
              <p style={{ fontSize: 18, marginTop: 16 }}>
                Pest Control 99, run by Multi Pest Care LLP, is a licensed pest
                control company serving homes, societies and offices in Mumbai,
                Navi Mumbai, Thane, Pune and Lonavala. It treats cockroaches,
                ants, bed bugs, termites, rodents, mosquitoes and wood borers
                using herbal and odourless-gel options, backed by a 365-day
                warranty and upfront pricing.
              </p>
              <p>
                Every visit starts with an inspection, a price confirmed before
                work begins, and a written service report. Our four offices —
                Andheri West, Kurla West, Mira Road and Pune — keep response
                times short across the region.
              </p>
            </div>
            <div className="svc-tw">
              <table>
                <caption className="svc-c" style={{ display: 'none' }}>
                  Pest Control 99 quick facts
                </caption>
                <tbody>
                  <tr>
                    <th scope="row">Services</th>
                    <td>Residential, society and commercial pest control</td>
                  </tr>
                  <tr>
                    <th scope="row">Areas served</th>
                    <td>Mumbai, Navi Mumbai, Thane, Pune, Lonavala</td>
                  </tr>
                  <tr>
                    <th scope="row">Response</th>
                    <td>Same-day service available</td>
                  </tr>
                  <tr>
                    <th scope="row">Warranty</th>
                    <td>365 days on eligible treatments</td>
                  </tr>
                  <tr>
                    <th scope="row">Treatments</th>
                    <td>Herbal, odourless gel, standard spray + gel</td>
                  </tr>
                  <tr>
                    <th scope="row">Pricing</th>
                    <td>Confirmed upfront, no hidden charges</td>
                  </tr>
                  <tr>
                    <th scope="row">Licence</th>
                    <td>Insecticide licence · GST registered</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="svc-alt">
        <div className="svc-wrap">
          <h2 className="svc-c">Pest Control Services in Mumbai</h2>
          <p className="svc-sub svc-c">
            Pick your pest to see the treatment we use and get a quote.
          </p>
          <div className="svc-grid svc-g3">
            {SERVICES.map((service) => (
              <article key={service.title} className="svc-card">
                <div className="svc-ic" aria-hidden="true">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="svc-pr">{formatFromPrice(service.fromPrice)}</span>
                {' · '}
                <Link to={service.href}>
                  <b>Get quote →</b>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing">
        <div className="svc-wrap">
          <h2 className="svc-c">Pest Control Pricing in Mumbai</h2>
          <p className="svc-sub svc-c">
            Starting prices by home size. Your exact price is confirmed before we
            begin.
          </p>
          <div className="svc-tw svc-price-table">
            <table>
              <caption style={{ display: 'none' }}>Starting prices by home size</caption>
              <thead>
                <tr>
                  <th scope="col">Home size</th>
                  <th scope="col">Cockroach &amp; Ants</th>
                  <th scope="col">Bed Bugs</th>
                  <th scope="col">Termite</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_ROWS.map((row) => (
                  <tr key={row.size}>
                    <th scope="row">{row.size}</th>
                    <td>{formatInr(row.cockroach)}</td>
                    <td>{formatInr(row.bedBugs)}</td>
                    <td>{formatInr(row.termite)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="svc-price-cards" aria-label="Starting prices by home size">
            {PRICING_ROWS.map((row) => (
              <article key={row.size} className="svc-price-card">
                <h4>{row.size}</h4>
                <ul>
                  <li>
                    <span>Cockroach &amp; Ants</span>
                    <strong>{formatInr(row.cockroach)}</strong>
                  </li>
                  <li>
                    <span>Bed Bugs</span>
                    <strong>{formatInr(row.bedBugs)}</strong>
                  </li>
                  <li>
                    <span>Termite</span>
                    <strong>{formatInr(row.termite)}</strong>
                  </li>
                </ul>
              </article>
            ))}
          </div>

          <h3 style={{ margin: '36px 0 12px' }}>Standard vs Premium treatment</h3>
          <div className="svc-tw svc-compare-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Standard</th>
                  <th scope="col">Premium</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Method</th>
                  <td>Spray + standard gel</td>
                  <td>Odourless gel</td>
                </tr>
                <tr>
                  <th scope="row">Kitchen items</th>
                  <td>Need to be removed</td>
                  <td>No removal needed</td>
                </tr>
                <tr>
                  <th scope="row">Best for</th>
                  <td>Budget-friendly cover</td>
                  <td>Homes with kids, pets or little time</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="svc-compare-cards" aria-label="Standard vs Premium treatment">
            <article className="svc-compare-card">
              <h4>Standard</h4>
              <ul>
                <li>
                  <span>Method</span>
                  <strong>Spray + standard gel</strong>
                </li>
                <li>
                  <span>Kitchen items</span>
                  <strong>Need to be removed</strong>
                </li>
                <li>
                  <span>Best for</span>
                  <strong>Budget-friendly cover</strong>
                </li>
              </ul>
            </article>
            <article className="svc-compare-card svc-compare-card--premium">
              <h4>Premium</h4>
              <ul>
                <li>
                  <span>Method</span>
                  <strong>Odourless gel</strong>
                </li>
                <li>
                  <span>Kitchen items</span>
                  <strong>No removal needed</strong>
                </li>
                <li>
                  <span>Best for</span>
                  <strong>Homes with kids, pets or little time</strong>
                </li>
              </ul>
            </article>
          </div>
          <p className="svc-c" style={{ marginTop: 14, fontSize: 14 }}>
            Plans: One-Time or Annual Maintenance Contract (AMC). Housing society
            inspection: free (₹0). Starting prices exclude GST.
          </p>
        </div>
      </section>

      <section id="process" className="svc-alt">
        <div className="svc-wrap">
          <h2 className="svc-c">How Our Pest Control Service Works</h2>
          <p className="svc-sub svc-c">From booking to warranty card in four steps.</p>
          <ol className="svc-grid svc-g4">
            {STEPS.map((step) => (
              <li key={step.title} className="svc-card svc-step">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="svc-band">
        <div className="svc-wrap">
          <h2 className="svc-c">Why Customers Choose Pest Control 99</h2>
          <p className="svc-sub svc-c">Four commitments on every job.</p>
          <div className="svc-grid svc-g4">
            {STATS.map((stat) => (
              <div key={stat.label} className="svc-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="safety">
        <div className="svc-wrap">
          <div className="svc-grid svc-g2" style={{ alignItems: 'center', gap: 44 }}>
            <div>
              <h2>Safe for Your Family, Pets and Home</h2>
              <p style={{ marginTop: 16 }}>
                Every treatment is chosen for your property type and household.
                Before the visit we share the active ingredient, the safe
                re-entry time and any preparation steps, so you know exactly what
                is used in your home.
              </p>
              <div className="svc-badges">
                <span>✓ Insecticide licence</span>
                <span>✓ GST registered</span>
                <span>✓ CIB&amp;RC-approved products</span>
              </div>
            </div>
            <div className="svc-card">
              <h3>Reviewed by our field team</h3>
              <p>
                Written and reviewed by our licensed technicians. Content last
                updated December 2026.
              </p>
              <p className="svc-pr">Safe products · Clear prep steps · Written report</p>
            </div>
          </div>
        </div>
      </section>

      <section id="areas" className="svc-alt svc-areas">
        <div className="svc-wrap">
          <h2 className="svc-c">Pest Control Near You</h2>
          <p className="svc-sub svc-c">
            Same-day service across five cities and the localities below.
          </p>
          <div className="svc-grid svc-g2" style={{ gap: 28 }}>
            {AREAS.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.places.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews">
        <div className="svc-wrap">
          <h2 className="svc-c">What Our Customers Say</h2>
          <p className="svc-sub svc-c">
            Rated {BUSINESS.aggregateRating.ratingValue} on Google from{' '}
            {BUSINESS.aggregateRating.reviewCount}+ reviews.
          </p>
          <div className="svc-grid svc-g3">
            {REVIEWS.map((review) => (
              <figure key={review.name} className="svc-card svc-rev" style={{ margin: 0 }}>
                <b>{review.name}</b> · {review.place}
                <br />
                <span className="svc-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
                <blockquote>{review.quote}</blockquote>
              </figure>
            ))}
          </div>
          <p className="svc-c" style={{ marginTop: 20 }}>
            <a className="svc-btn o" href="#quote">
              Get a free quote →
            </a>
          </p>
        </div>
      </section>

      <section id="faq" className="svc-alt">
        <div className="svc-wrap">
          <h2 className="svc-c">Pest Control FAQs</h2>
          <p className="svc-sub svc-c">Quick answers to what customers ask most.</p>
          {FAQS.map((item, index) => (
            <details key={item.q} open={index === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="svc-final">
        <div className="svc-wrap">
          <h2>A Pest-Free Home Starts Today</h2>
          <p>Get your free quote in 60 seconds or talk to our team now.</p>
          <div className="svc-cta">
            <a className="svc-btn w" href="#quote">
              Get Free Quote →
            </a>
            <a className="svc-btn o" href={`tel:${BUSINESS.phoneTel}`}>
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <div className="svc-bar">
        <a className="svc-btn n" href={`tel:${BUSINESS.phoneTel}`}>
          Call
        </a>
        <a
          className="svc-btn o"
          href={whatsAppUrl('Hi Pest Control 99, I want a free quote.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        <a className="svc-btn" href="#quote">
          Free Quote
        </a>
      </div>
    </div>
  );
}
