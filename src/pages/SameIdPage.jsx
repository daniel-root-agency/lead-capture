import { useState } from "react";
import TestCard from "../components/TestCard";
import AdLinks from "../components/AdLinks";
import Sent from "../components/Sent";
import A from "../components/A";

// Two landing pages that both use the form id "lead-form" but name their
// boxes differently — common when one page template is copied and edited.
const VARIANTS = {
  a: {
    title: "Landing page A — storm damage",
    other: "/landing-b",
    fields: [
      { name: "name", label: "Your name" },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone", type: "tel" },
    ],
  },
  b: {
    title: "Landing page B — gutters",
    other: "/landing-a",
    fields: [
      { name: "full_name", label: "Full name" },
      { name: "email_address", label: "Email", type: "email" },
      { name: "mobile", label: "Mobile", type: "tel" },
    ],
  },
};

export default function SameIdPage({ variant }) {
  const v = VARIANTS[variant];
  const [sent, setSent] = useState(false);
  return (
    <>
      <TestCard
        title={`Lead script — same form id on two pages (${variant.toUpperCase()})`}
        what="Landing pages A and B both use the form id lead-form, but their boxes have different names. The CRM keeps one mapping per form id, so both pages share it."
        needs="Lead script ON."
        steps={[
          "Send the form on page A, then map lead-form in the CRM (name, email, phone).",
          "Send the form on page A again: a lead is created.",
          "Go to page B and send its form.",
          "Open the mapping for lead-form again and look at which fields it lists; map them and save.",
          "Send page A again.",
        ]}
        expect={[
          "Page B fails with page A's mapping (its names differ).",
          "The mapping screen only lists page B's names (from the latest submission). Saving it removes page A's mapping.",
          "Page A then fails again.",
        ]}
      />
      <AdLinks path={variant === "a" ? "/landing-a" : "/landing-b"} />
      <section className="card">
        <h2>{v.title}</h2>
        <p className="muted">Form id <code>lead-form</code>. <A to={v.other}>Go to the other landing page</A>.</p>
        {sent ? (
          <Sent show onReset={() => setSent(false)} />
        ) : (
          <form id="lead-form" className="site-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            {v.fields.map((f) => (
              <label key={f.name}>{f.label}<input name={f.name} type={f.type || "text"} /></label>
            ))}
            <button type="submit" className="btn">Get my free quote</button>
          </form>
        )}
      </section>
    </>
  );
}
