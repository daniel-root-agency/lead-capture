import { useState } from "react";
import TestCard from "../components/TestCard";
import Sent from "../components/Sent";

// Field kinds that a field-copying script can mishandle: several values under
// one name, a consent box, a spam trap, dates, numbers, sliders and files.
export default function FieldTypes() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <TestCard
        title="Lead script — different kinds of field"
        what="One form with checkboxes that share a name, a list you can pick several from, a consent box, a hidden spam-trap box, and date, number, slider and photo fields."
        needs="Lead script ON. Map form field-types-form (name → Full Name, email → Email, phone → Phone) after the first send."
        steps={[
          "Fill in name, email and phone.",
          "Tick Roofing, Gutters and Siding. Pick Monday and Wednesday in the list (hold Cmd or Ctrl).",
          "Tick the consent box, pick a date, set the roof age and budget, and attach any photo.",
          "Leave the spam-trap box empty (it is hidden from people).",
          "Press Send, then compare the test panel with the lead's Intake Notes.",
        ]}
        expect={[
          "Services: are all three ticked values kept, or only the last one?",
          "Preferred days: are both kept, or only the first?",
          "Consent: does 'sms_consent: yes' reach the lead, and only as a note?",
          "Spam trap: is website_url sent (empty fields are skipped; fill it once to check)?",
          "Date, number and slider arrive as text. The photo is skipped.",
        ]}
      />
      <section className="card">
        <h2>Free inspection request</h2>
        <p className="muted">Form id <code>field-types-form</code>.</p>
        {sent ? (
          <Sent show onReset={() => setSent(false)} />
        ) : (
          <form id="field-types-form" className="site-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <label>Your name<input name="name" required /></label>
            <label>Email<input name="email" type="email" /></label>
            <label>Phone<input name="phone" type="tel" /></label>

            <fieldset>
              <legend>Services (tick any)</legend>
              <label className="check"><input type="checkbox" name="services" value="Roofing" /> Roofing</label>
              <label className="check"><input type="checkbox" name="services" value="Gutters" /> Gutters</label>
              <label className="check"><input type="checkbox" name="services" value="Siding" /> Siding</label>
            </fieldset>

            <label>
              Preferred days (pick several)
              <select name="preferred_days" multiple size={5}>
                <option>Monday</option>
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
              </select>
            </label>

            <label>Preferred date<input name="preferred_date" type="date" /></label>
            <label>Roof age (years)<input name="roof_age" type="number" min="0" max="100" /></label>
            <label>Budget (thousands)<input name="budget" type="range" min="5" max="50" defaultValue="15" /></label>
            <label>Photos of the roof<input name="photos" type="file" accept="image/*" multiple /></label>

            {/* Spam trap: visible to bots, hidden from people. Common on WordPress forms. */}
            <label className="trap" aria-hidden="true">
              Website (leave empty)
              <input name="website_url" tabIndex={-1} autoComplete="off" />
            </label>

            <label className="check">
              <input type="checkbox" name="sms_consent" value="yes" /> I agree to receive calls and texts about my request.
            </label>
            <button type="submit" className="btn">Send</button>
          </form>
        )}
      </section>
    </>
  );
}
