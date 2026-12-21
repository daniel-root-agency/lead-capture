import A from "../components/A";
import AdLinks from "../components/AdLinks";

export default function Services() {
  return (
    <>
      <section className="card">
        <p className="eyebrow">Second page with no form</p>
        <h1>Our services</h1>
        <p>
          A second page without a form, for longer journeys: land on Home from an ad, come here, then go to a form. You
          can also land here directly from a different ad to test what happens when a visitor arrives twice from two
          sources.
        </p>
        <ul>
          <li>Roof inspection and repair</li>
          <li>Full roof replacement</li>
          <li>Gutters and downspouts</li>
          <li>Siding</li>
        </ul>
        <div className="cta-row">
          <A to="/form-inline" className="btn">Get a free quote (CRM form)</A>
          <A to="/quote" className="btn ghost">Request a quote (site's own form)</A>
        </div>
      </section>
      <AdLinks path="/services" title="Arrive on this page from an ad" />
    </>
  );
}
