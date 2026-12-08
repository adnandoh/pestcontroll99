/**
 * Starting residential prices from the Mumbai brochure rate card.
 * Premium gel uses the same +15% booking uplift as the live form
 * (`tierAmount` in catalogPricing) on the brochure standard base.
 */
const PRICING_ROWS = [
  { size: '1RK', standard: 1000, premium: 1150, bedBugs: 2000, termite: 2000 },
  { size: '1BHK', standard: 1200, premium: 1380, bedBugs: 2500, termite: 2500 },
  { size: '2BHK', standard: 1500, premium: 1725, bedBugs: 3000, termite: 3000 },
  { size: '3BHK', standard: 1800, premium: 2070, bedBugs: 3500, termite: 3500 },
  { size: '4BHK', standard: 2000, premium: 2300, bedBugs: 4000, termite: 4000 },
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
