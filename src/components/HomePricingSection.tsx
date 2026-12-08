/**
 * Starting residential one-time prices from live CRM catalog
 * (GET /api/customer/catalog/?city=Mumbai) — same excl-GST amounts the
 * booking form uses for Cockroach Standard / Cockroach Premium,
 * Bed Bugs, and Termite Spot Treatment.
 */
const PRICING_ROWS = [
  { size: '1RK', standard: 1000, premium: 2000, bedBugs: 2000, termite: 2500 },
  { size: '1BHK', standard: 1250, premium: 2500, bedBugs: 2500, termite: 2700 },
  { size: '2BHK', standard: 1600, premium: 3000, bedBugs: 3000, termite: 3200 },
  { size: '3BHK', standard: 1900, premium: 3500, bedBugs: 3500, termite: 3800 },
  { size: '4BHK', standard: 2300, premium: 4000, bedBugs: 4000, termite: 4200 },
] as const;

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function HomePricingSection() {
  return (
    <section className="home-pricing" aria-labelledby="home-pricing-heading">
      <div className="home-pricing-inner">
        <header className="home-pricing-header">
          <h2 id="home-pricing-heading" className="home-pricing-title">
            Transparent Pest Control Pricing in Mumbai
          </h2>
          <p className="home-pricing-sub">
            Starting prices by home size. Your exact price appears instantly in
            the booking form.
          </p>
        </header>

        <div className="home-pricing-table-wrap">
          <table className="home-pricing-table">
            <thead>
              <tr>
                <th scope="col">Home size</th>
                <th scope="col">
                  Cockroach &amp; Ants
                  <span className="home-pricing-th-sub">Standard</span>
                </th>
                <th scope="col">
                  Cockroach &amp; Ants
                  <span className="home-pricing-th-sub">Premium gel</span>
                </th>
                <th scope="col">Bed Bugs</th>
                <th scope="col">Termite</th>
              </tr>
            </thead>
            <tbody>
              {PRICING_ROWS.map((row) => (
                <tr key={row.size}>
                  <th scope="row">{row.size}</th>
                  <td>{formatInr(row.standard)}</td>
                  <td>{formatInr(row.premium)}</td>
                  <td>{formatInr(row.bedBugs)}</td>
                  <td>{formatInr(row.termite)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="home-pricing-footer">
          <p className="home-pricing-note">
            Annual Maintenance Contract (AMC) plans available for homes,
            societies and offices. Starting prices exclude GST.
          </p>
          <a className="home-pricing-cta" href="#get-quote">
            Get my exact price <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
