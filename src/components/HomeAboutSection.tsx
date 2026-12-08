import { Link } from 'react-router-dom';
import { BUSINESS } from '@/config/business';

const FACTS: { label: string; value: string }[] = [
  {
    label: 'Services',
    value: 'Residential, society & commercial pest control',
  },
  {
    label: 'Areas served',
    value: 'Mumbai, Navi Mumbai, Thane, Pune, Lonavala',
  },
  {
    label: 'Response',
    value: 'Same-day service available',
  },
  {
    label: 'Warranty',
    value: '365 days on eligible treatments',
  },
  {
    label: 'Treatments',
    value: 'Herbal, odourless gel, standard spray + gel',
  },
  {
    label: 'Pricing',
    value: 'Upfront – use the price estimate',
  },
  {
    label: 'Licence',
    value: 'Insecticide licence · GST registered',
  },
];

export default function HomeAboutSection() {
  return (
    <section className="home-about" aria-labelledby="home-about-heading">
      <div className="home-about-inner">
        <div className="home-about-copy">
          <p className="home-about-eyebrow">About us</p>
          <h2 id="home-about-heading" className="home-about-title">
            What is Pest Control 99?
          </h2>
          <p className="home-about-lead">
            {BUSINESS.brandName}, run by {BUSINESS.legalName}, is a licensed pest
            control company serving homes, societies and offices in Mumbai, Navi
            Mumbai, Thane, Pune and Lonavala. We treat cockroaches, ants, bed bugs,
            termites, rodents, mosquitoes and wood borers using herbal and
            odourless-gel options, backed by a 365-day warranty and upfront
            pricing.
          </p>
          <Link to="/about" className="home-about-cta">
            Read our story <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="home-about-card" role="table" aria-label="Company facts">
          {FACTS.map((row) => (
            <div key={row.label} className="home-about-row" role="row">
              <div className="home-about-label" role="rowheader">
                {row.label}
              </div>
              <div className="home-about-value" role="cell">
                {row.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
