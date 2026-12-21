import { useState } from "react";
import TestCard from "../components/TestCard";
import AdLinks from "../components/AdLinks";

// The site's OWN contact form. It knows nothing about the CRM. It handles its
// own submit (as a typical "AJAX" website form does) and shows a thank-you.
// The lead script, if it is on, copies what was typed and sends it to the CRM.
export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <TestCard
        title="Lead script — contact form"
        what="An ordinary website contact form with typical field names. The form stays on the page after sending, like most modern site forms."
        needs="Lead script ON."
        steps={[
          "Arrive with an ad link below, or land on Home from an ad and come here.",
          "Fill in the form and press Send message.",
          "Open the test panel → Sent to CRM to see every field the script copied.",
          "First time only: in the CRM, open the script's Submissions, pick form 'contact-form' and map your-name, your-email and your-tel. Then submit again.",
        ]}
        expect={[
          "Before mapping: the submission is logged as an error and no prospect is created.",
          "After mapping: a prospect with name, email and phone in the right fields.",
          "Everything not mapped (message, service, newsletter, hidden page id) appears in Intake Notes.",
          "Lead Source and Marketing Source match the ad link you arrived with.",
        ]}
      />
      <AdLinks path="/contact" />
      <section className="card">
        <h2>Contact us</h2>
        {sent ? (
          <div className="notice ok">
            Thanks, your message was sent. (This site did nothing with it. Check the test panel for what the script sent.)
            <button type="button" onClick={() => setSent(false)}>Send another</button>
          </div>
        ) : (
          <form
            id="contact-form"
            className="site-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label>Your name<input name="your-name" autoComplete="name" required /></label>
            <label>Email<input name="your-email" type="email" autoComplete="email" /></label>
            <label>Phone<input name="your-tel" type="tel" autoComplete="tel" /></label>
            <label>
              Service
              <select name="service" defaultValue="">
                <option value="">Choose…</option>
                <option>Roof repair</option>
                <option>Roof replacement</option>
                <option>Gutters</option>
              </select>
            </label>
            <label>Message<textarea name="your-message" rows={4} /></label>
            <label className="check"><input type="checkbox" name="newsletter" value="yes" /> Send me the newsletter</label>
            <label className="check"><input type="checkbox" name="call-me" value="yes" /> Call me back</label>
            {/* Hidden values that website builders commonly add to forms. */}
            <input type="hidden" name="page_id" value="42" />
            <input type="hidden" name="_wpnonce" value="demo-nonce-123" />
            <button type="submit" className="btn">Send message</button>
          </form>
        )}
      </section>
    </>
  );
}
