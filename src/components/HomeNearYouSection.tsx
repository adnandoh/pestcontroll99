import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getAreaPath } from '@/config/areasWeServe';

type NearYouCity = {
  id: string;
  label: string;
  areas: { name: string; slug: string }[];
};

const CITIES: NearYouCity[] = [
  {
    id: 'mumbai',
    label: 'Mumbai',
    areas: [
      { name: 'Andheri', slug: 'andheri' },
      { name: 'Borivali', slug: 'borivali' },
      { name: 'Kandivali', slug: 'kandivali' },
      { name: 'Malad', slug: 'malad' },
      { name: 'Goregaon', slug: 'goregaon' },
      { name: 'Santacruz', slug: 'santacruz' },
      { name: 'Vile Parle', slug: 'vile-parle' },
      { name: 'Bandra', slug: 'bandra' },
      { name: 'Dadar', slug: 'dadar' },
      { name: 'Chembur', slug: 'chembur' },
      { name: 'Ghatkopar', slug: 'ghatkopar' },
      { name: 'Mulund', slug: 'mulund' },
      { name: 'Worli', slug: 'worli' },
      { name: 'Powai', slug: 'powai' },
      { name: 'Wadala', slug: 'wadala' },
      { name: 'Kurla', slug: 'kurla' },
    ],
  },
  {
    id: 'navi-mumbai',
    label: 'Navi Mumbai',
    areas: [
      { name: 'Vashi', slug: 'vashi' },
      { name: 'Nerul', slug: 'nerul' },
      { name: 'Kharghar', slug: 'kharghar' },
      { name: 'Airoli', slug: 'airoli' },
      { name: 'Belapur', slug: 'belapur' },
      { name: 'Seawoods', slug: 'seawoods' },
      { name: 'Ghansoli', slug: 'ghansoli' },
      { name: 'Ulwe', slug: 'ulwe' },
    ],
  },
  {
    id: 'thane',
    label: 'Thane',
    areas: [
      { name: 'Mira Road', slug: 'mira-road' },
      { name: 'Bhayandar', slug: 'bhayandar' },
      { name: 'Kalyan', slug: 'kalyan' },
      { name: 'Dombivli', slug: 'dombivli' },
      { name: 'Vasai', slug: 'vasai' },
      { name: 'Virar', slug: 'virar' },
      { name: 'Bhiwandi', slug: 'bhiwandi' },
      { name: 'Mumbra', slug: 'mumbra' },
    ],
  },
  {
    id: 'pune',
    label: 'Pune',
    areas: [
      { name: 'Pune', slug: 'pune' },
      { name: 'Khandala', slug: 'khandala' },
      { name: 'Khopoli', slug: 'khopoli' },
    ],
  },
  {
    id: 'lonavala',
    label: 'Lonavala',
    areas: [
      { name: 'Lonavala', slug: 'lonavala' },
      { name: 'Khandala', slug: 'khandala' },
      { name: 'Khopoli', slug: 'khopoli' },
    ],
  },
];

export default function HomeNearYouSection() {
  const [activeId, setActiveId] = useState(CITIES[0].id);
  const activeCity = CITIES.find((city) => city.id === activeId) ?? CITIES[0];

  return (
    <section id="areas-we-serve" className="home-near" aria-labelledby="home-near-heading">
      <div className="home-near-inner">
        <header className="home-near-header">
          <h2 id="home-near-heading" className="home-near-title">
            Pest Control Services Near You
          </h2>
          <p className="home-near-sub">
            Same-day service across Mumbai, Navi Mumbai, Thane, Pune and Lonavala.
          </p>
        </header>

        <div
          className="home-near-tabs"
          role="tablist"
          aria-label="Service cities"
        >
          {CITIES.map((city) => {
            const selected = city.id === activeCity.id;
            return (
              <button
                key={city.id}
                type="button"
                role="tab"
                id={`home-near-tab-${city.id}`}
                aria-selected={selected}
                aria-controls="home-near-panel"
                className={`home-near-tab${selected ? ' is-active' : ''}`}
                onClick={() => setActiveId(city.id)}
              >
                {city.label}
              </button>
            );
          })}
        </div>

        <div
          id="home-near-panel"
          className="home-near-panel"
          role="tabpanel"
          aria-labelledby={`home-near-tab-${activeCity.id}`}
        >
          <ul className="home-near-links">
            {activeCity.areas.map((area) => (
              <li key={`${activeCity.id}-${area.slug}`}>
                <Link to={getAreaPath(area.slug)} className="home-near-link">
                  <span className="home-near-chevron" aria-hidden="true">
                    ›
                  </span>
                  Pest Control in {area.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="home-near-photo">
            <img
              src="/images/near-you-service-areas.webp"
              alt="Licensed Pest Control 99 technician arriving for same-day service at a local apartment society"
              loading="lazy"
              decoding="async"
              width={640}
              height={480}
            />
          </div>
        </div>

        <p className="home-near-footnote">
          Also serving: Navi Mumbai (Vashi, Nerul, Kharghar, Airoli, Belapur…) ·
          Thane (Mira Road, Bhayandar, Kalyan, Dombivli…) · Pune (Khandala,
          Khopoli route, city) · Lonavala. Each city links to its own page.
        </p>
      </div>
    </section>
  );
}
