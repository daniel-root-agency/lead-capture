import { useState } from "react";
import TestCard from "../components/TestCard";
import Sent from "../components/Sent";

const digits = (s) => String(s || "").replace(/\D/g, "");

// The site checks the values itself and refuses bad ones, as most real forms
// do. The lead script copies the form every time Send is pressed, before the
// site's check runs.
export default function Validation() {
  const [errors, setErrors] = useState({});
  const [attempts, setAttempts] = useState(0);
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setAttempts((n) => n + 1);
    const f = new FormData(e.currentTarget);
    const next = {};
    if (!String(f.get("contact_name") || "").trim()) next.contact_name = "Enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(f.get("contact_email") || ""))) next.contact_email = "Enter a valid email.";
    if (digits(f.get("contact_phone")).length !== 10) next.contact_phone = "Phone must be 10 digits.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  return (
    <>
      <TestCard
        title="Lead script — form that rejects bad values"
        what="The site checks the name, email and phone itself and shows errors. The visitor fixes them and tries again, as on most real sites."
        needs="Lead script ON. Map form validated-form first (contact_name → Full Name, contact_email → Email, contact_phone → Phone)."
        steps={[
          "Type a name, the email pat@ and the phone 123, then press Send. The site shows errors.",
          "Fix the email only and press Send again. More errors.",
          "Fix the phone and press Send. The site accepts it.",
          "Check the test panel → Sent to CRM: one submission per press of Send.",
        ]}
        expect={[
          "Three submissions reach the CRM for one visitor.",
          "The first two carry the bad values. With the invalid email mapped, the CRM rejects them with 'Invalid email'.",
          "Check whether a lead was created before the visitor finished, and whether the final good one became a duplicate or a repeat.",
        ]}
      />
      <section className="card">
        <h2>Request a callback</h2>
        <p className="muted">Form id <code>validated-form</code>. Times Send was pressed: <strong>{attempts}</strong></p>
        {sent ? (
          <Sent show onReset={() => { setSent(false); setAttempts(0); setErrors({}); }} />
        ) : (
          <form id="validated-form" className="site-form" noValidate onSubmit={onSubmit}>
            <label>
              Your name
              <input name="contact_name" aria-invalid={!!errors.contact_name} />
              {errors.contact_name && <span className="field-error">{errors.contact_name}</span>}
            </label>
            <label>
              Email
              <input name="contact_email" type="email" aria-invalid={!!errors.contact_email} />
              {errors.contact_email && <span className="field-error">{errors.contact_email}</span>}
            </label>
            <label>
              Phone
              <input name="contact_phone" type="tel" aria-invalid={!!errors.contact_phone} />
              {errors.contact_phone && <span className="field-error">{errors.contact_phone}</span>}
            </label>
            <button type="submit" className="btn">Send</button>
          </form>
        )}
      </section>
    </>
  );
}
