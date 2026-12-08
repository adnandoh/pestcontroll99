const STEPS = [
  {
    step: 1,
    title: 'Book in 60 seconds',
    detail: 'Use the form, call or WhatsApp. Pick pest, home size and slot.',
  },
  {
    step: 2,
    title: 'Inspection & upfront price',
    detail: 'We confirm the infestation and the final price before we start.',
  },
  {
    step: 3,
    title: 'Treatment by licensed technicians',
    detail: 'ID-verified team, PPE, and the treatment you chose.',
  },
  {
    step: 4,
    title: 'Warranty card & follow-up',
    detail:
      'Written service report, 365-day warranty and free re-visit if pests return.',
  },
] as const;

export default function HomeHowItWorksSection() {
  return (
    <section className="home-steps" aria-labelledby="home-steps-heading">
      <div className="home-steps-inner">
        <header className="home-steps-header">
          <h2 id="home-steps-heading" className="home-steps-title">
            How Our Pest Control Service Works
          </h2>
          <p className="home-steps-sub">
            From booking to warranty card in four simple steps.
          </p>
        </header>

        <ol className="home-steps-grid">
          {STEPS.map((item) => (
            <li key={item.step} className="home-steps-card">
              <span className="home-steps-badge" aria-hidden="true">
                {item.step}
              </span>
              <h3 className="home-steps-card-title">{item.title}</h3>
              <p className="home-steps-card-detail">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
