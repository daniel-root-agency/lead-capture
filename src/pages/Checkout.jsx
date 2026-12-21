import { useState } from "react";
import TestCard from "../components/TestCard";

// A form with fields that should NEVER be copied into a CRM. Use made-up
// values only.
export default function Checkout() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <TestCard
        title="Lead script — form with sensitive fields"
        what="A deposit form with a password, a card number, an expiry date and a security code. It shows which of these the lead script copies."
        needs="Lead script ON."
        steps={[
          "Type made-up values only. For the card use the standard test number 4242 4242 4242 4242, any future date and any 3 digits.",
          "Press Pay deposit.",
          "Open the test panel → Sent to CRM and look at the list of fields that were sent.",
        ]}
        expect={[
          "Is the password missing from what was sent? (It should be.)",
          "Are the card number, expiry and security code missing? If they were sent, they are also stored in the CRM and written into the lead's Intake Notes.",
          "Delete the test prospect afterwards.",
        ]}
      />
      <div className="notice bad">Never type a real card number or a real password on this page.</div>
      <section className="card">
        <h2>Pay a deposit</h2>
        {sent ? (
          <div className="notice ok">
            Nothing was charged; this form does nothing. Check the test panel.
            <button type="button" onClick={() => setSent(false)}>Try again</button>
          </div>
        ) : (
          <form id="checkout-form" className="site-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <label>Full name<input name="full_name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
            <label>Account password<input name="account_password" type="password" autoComplete="new-password" /></label>
            <label>Card number<input name="card_number" inputMode="numeric" autoComplete="cc-number" placeholder="4242 4242 4242 4242" /></label>
            <div className="two">
              <label>Expiry<input name="card_expiry" autoComplete="cc-exp" placeholder="MM/YY" /></label>
              <label>Security code<input name="card_cvc" inputMode="numeric" autoComplete="cc-csc" placeholder="123" /></label>
            </div>
            <button type="submit" className="btn">Pay deposit</button>
          </form>
        )}
      </section>
    </>
  );
}
