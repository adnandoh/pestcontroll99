const COMMITMENTS = [
  {
    value: '365',
    label: 'Day Warranty',
    detail: 'On eligible treatments',
  },
  {
    value: 'Herbal',
    label: '& Gel Options',
    detail: 'Odourless, family-friendly',
  },
  {
    value: 'Same',
    label: 'Day Response',
    detail: 'Book before noon for same-day slots',
  },
  {
    value: '₹0',
    label: 'Hidden Charges',
    detail: 'Price confirmed upfront',
  },
] as const;

export default function HomeWhyChooseSection() {
  return (
    <section className="home-why" aria-labelledby="home-why-heading">
      <div className="home-why-inner">
        <header className="home-why-header">
          <h2 id="home-why-heading" className="home-why-title">
            Why Customers Choose Pest Control 99
          </h2>
          <p className="home-why-sub">Four commitments on every single job.</p>
        </header>

        <div className="home-why-grid">
          {COMMITMENTS.map((item) => (
            <div key={item.label} className="home-why-card">
              <div className="home-why-value">{item.value}</div>
              <div className="home-why-label">{item.label}</div>
              <p className="home-why-detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
