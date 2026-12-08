const SAFETY_BADGES = [
  'Insecticide licence',
  'GST registered',
  'CIB&RC-approved products',
] as const;

const SAFETY_POINTS = [
  {
    title: 'Herbal & odourless-gel options',
    detail:
      'Choose Premium treatment for no kitchen-item removal and minimal odour.',
  },
  {
    title: 'Licensed, ID-verified technicians',
    detail:
      'Trained team with PPE. Technician name and photo shared before arrival.',
  },
  {
    title: 'Products disclosed',
    detail:
      'Active ingredient, dilution and safe re-entry time shared for each treatment.',
  },
] as const;

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function HomeSafetySection() {
  return (
    <section className="home-safety" aria-labelledby="home-safety-heading">
      <div className="home-safety-inner">
        <div className="home-safety-copy">
          <p className="home-safety-eyebrow">Safety first</p>
          <h2 id="home-safety-heading" className="home-safety-title">
            Safe for Your Family, Pets and Home
          </h2>
          <p className="home-safety-lead">
            Every treatment is chosen for your property type and household. We
            share the active ingredients, safe re-entry time and preparation
            steps before the visit — so you always know what is used in your
            home.
          </p>
          <ul className="home-safety-badges">
            {SAFETY_BADGES.map((badge) => (
              <li key={badge} className="home-safety-badge">
                <span className="home-safety-badge-check" aria-hidden="true">
                  <CheckIcon />
                </span>
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="home-safety-points">
          {SAFETY_POINTS.map((point) => (
            <article key={point.title} className="home-safety-card">
              <span className="home-safety-card-icon" aria-hidden="true">
                <CheckIcon />
              </span>
              <div className="home-safety-card-copy">
                <h3 className="home-safety-card-title">{point.title}</h3>
                <p className="home-safety-card-detail">{point.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
