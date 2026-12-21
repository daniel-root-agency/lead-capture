import A from "../components/A";
import AdLinks from "../components/AdLinks";

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Landing page (no form here)</p>
        <h1>Roofs that outlast the weather.</h1>
        <p>
          Summit Demo Roofing is a made-up company. This site exists only to test how a CRM captures leads from a website:
          through the CRM's own lead form, and through the lead script watching this site's own forms.
        </p>
        <div className="cta-row">
          <A to="/form-inline" className="btn">Get a free quote (CRM form)</A>
          <A to="/contact" className="btn ghost">Contact us (site's own form)</A>
        </div>
      </section>

      <section className="card">
        <h2>Start a test here</h2>
        <p>
          This is "page A": the page a visitor lands on from an ad. It has no form. Arrive with one of the links below,
          then use the menu to go to a page with a form and submit it. That shows whether the source survives the move
          from one page to another.
        </p>
        <AdLinks path="/" title="Arrive on the home page from an ad" />
      </section>

      <section className="three">
        <div className="card">
          <h3>Repairs</h3>
          <p>Leaks, storm damage and missing shingles fixed quickly.</p>
        </div>
        <div className="card">
          <h3>Replacement</h3>
          <p>Full tear-off and replacement with a written warranty.</p>
        </div>
        <div className="card">
          <h3>Gutters</h3>
          <p>Seamless gutters and guards, fitted in a day.</p>
        </div>
      </section>
      <p className="muted">
        New here? Open the <A to="/test-guide">test guide</A> for the full list of tests, or <A to="/setup">Setup</A> to
        connect this site to your CRM.
      </p>
    </>
  );
}
