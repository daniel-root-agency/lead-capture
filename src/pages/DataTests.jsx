import { useRef, useState } from "react";
import TestCard from "../components/TestCard";
import Sent from "../components/Sent";

const n = () => String(Date.now()).slice(-5);
const LONG = "Roof leaks over the kitchen after heavy rain. ".repeat(60).trim(); // about 2,700 characters

// Ready-made values that test how the CRM handles unusual input.
// Each fills the form; the tester then presses Send.
const CASES = [
  { label: "Phone only", fill: () => ({ phone: `555 019 ${n().slice(-4)}` }), expect: "Lead created as 'Unknown Caller'." },
  { label: "Email only", fill: () => ({ email: `test.emailonly+${n()}@example.com` }), expect: "Lead created as 'Unknown Lead'." },
  { label: "Name only", fill: () => ({ name: `Pat Nameonly${n()}` }), expect: "Lead created with no way to contact them. Is that allowed?" },
  { label: "Invalid email + valid phone", fill: () => ({ name: "Pat Badmail", email: "pat@", phone: `555 020 ${n().slice(-4)}` }), expect: "Does the whole lead fail because of the email, even though the phone is fine?" },
  { label: "One-word name", fill: () => ({ name: "Madonna", phone: `555 021 ${n().slice(-4)}` }), expect: "First name Madonna, last name empty." },
  { label: "Three-part name", fill: () => ({ name: "Mary Ann van der Berg", phone: `555 022 ${n().slice(-4)}` }), expect: "First name Mary, last name 'Ann van der Berg'." },
  { label: "International phone", fill: () => ({ name: "Pat Intl", phone: "+44 20 7946 0958", email: `test.intl+${n()}@example.com` }), expect: "How is a non-US number stored? Does it still match a repeat visitor?" },
  { label: "Phone with letters / extension", fill: () => ({ name: "Pat Ext", phone: `(555) 023-${n().slice(-4)} ext 12` }), expect: "Is the extension kept or does it break the phone?" },
  { label: "Non-English and emoji", fill: () => ({ name: "José Müller 👷", email: `test.unicode+${n()}@example.com`, message: "Necesito reparar el techo 🏠 — urgent!" }), expect: "Accents and emoji survive into the lead and notes." },
  { label: "Very long message", fill: () => ({ name: "Pat Longtext", phone: `555 024 ${n().slice(-4)}`, message: LONG }), expect: "The script cuts at 2,000 characters; the notes line at 1,000. Check where it was cut." },
  { label: "Spaces around values", fill: () => ({ name: "   Pat Spaces   ", email: `  test.spaces+${n()}@example.com  `, phone: `  555 025 ${n().slice(-4)}  ` }), expect: "Spaces are trimmed." },
  { label: "Capital letters in email", fill: () => ({ name: "Pat Caps", email: `Test.CAPS+${n()}@Example.COM` }), expect: "Does a later visit with the same email in lower case match the same lead?" },
];

export default function DataTests() {
  const formRef = useRef(null);
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [current, setCurrent] = useState(null);
  const [sent, setSent] = useState(0);

  const set = (k) => (e) => setValues({ ...values, [k]: e.target.value });

  return (
    <>
      <TestCard
        title="Lead script — unusual data"
        what="One simple form plus buttons that fill it with tricky values: missing details, bad email, odd names and phones, long text, non-English text."
        needs="Lead script ON. Map form data-test-form once (your-name → Full Name, your-email → Email, your-tel → Phone)."
        steps={[
          "Press a test button to fill the form, then press Send.",
          "Check the lead in the CRM against the expectation shown under the buttons.",
          "Use 'Send twice quickly' to see what happens when a visitor double-clicks.",
        ]}
        expect={[
          "Each case either creates a sensible lead or fails with a clear reason in Submissions.",
          "Double-click: two submissions; the second should be a repeat, not a second lead.",
        ]}
      />
      <section className="card">
        <h2>Fill with test values</h2>
        <div className="case-grid">
          {CASES.map((c) => (
            <button key={c.label} type="button" className="btn ghost" onClick={() => { setValues({ name: "", email: "", phone: "", message: "", ...c.fill() }); setCurrent(c); }}>
              {c.label}
            </button>
          ))}
        </div>
        {current && <p className="notice"><strong>{current.label}:</strong> {current.expect}</p>}
      </section>
      <section className="card">
        <h2>Contact us</h2>
        <p className="muted">Form id <code>data-test-form</code>. Times sent: <strong>{sent}</strong></p>
        <form ref={formRef} id="data-test-form" className="site-form" noValidate onSubmit={(e) => { e.preventDefault(); setSent((s) => s + 1); }}>
          <label>Your name<input name="your-name" value={values.name} onChange={set("name")} /></label>
          <label>Email<input name="your-email" type="email" value={values.email} onChange={set("email")} /></label>
          <label>Phone<input name="your-tel" type="tel" value={values.phone} onChange={set("phone")} /></label>
          <label>Message<textarea name="your-message" rows={4} value={values.message} onChange={set("message")} /></label>
          <div className="cta-row">
            <button type="submit" className="btn">Send</button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                formRef.current.requestSubmit();
                formRef.current.requestSubmit();
              }}
            >
              Send twice quickly
            </button>
            <button type="button" className="btn ghost" onClick={() => { setValues({ name: "", email: "", phone: "", message: "" }); setCurrent(null); }}>
              Clear
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
