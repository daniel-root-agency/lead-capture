import TestCard from "../components/TestCard";
import { PRESETS } from "../presets";
import { hostedFormUrl } from "../config";

export default function FormHosted() {
  const base = hostedFormUrl();
  const current = window.location.search;
  return (
    <>
      <TestCard
        title="CRM lead form — shareable link"
        what="The form on its own page on the CRM's address, the way it opens from a text message, an email or a social post."
        needs="none. The switches on this site do not affect the CRM's own page."
        steps={[
          "Open one of the links below. Each opens the CRM's form page with tracking tags in its address.",
          "Fill in the form and press Send.",
          "Try it on a phone as well by opening this site there.",
        ]}
        expect={[
          "A new prospect with Marketing Source matching the link you used.",
          "With the 'no tags' link: the lead is created and the source is blank.",
        ]}
      />
      <section className="card">
        <h2>Open the form with tags</h2>
        {!base && <p className="notice warn">Set the CRM address and form key on the Setup page.</p>}
        {base && (
          <ul className="link-list">
            {PRESETS.map((p) => (
              <li key={p.label}>
                <a href={p.query ? `${base}?${p.query}` : base} target="_blank" rel="noreferrer">{p.label}</a>
              </li>
            ))}
          </ul>
        )}
        {base && current && (
          <p>
            <a className="btn ghost" href={`${base}${current}`} target="_blank" rel="noreferrer">
              Open the form carrying this page's own tags
            </a>
          </p>
        )}
      </section>
    </>
  );
}
