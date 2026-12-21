import TestCard from "../components/TestCard";
import AdLinks from "../components/AdLinks";

// A second own form with DIFFERENT field names and a different form id, which
// leaves the page the instant it is submitted (redirect to a thank-you page).
export default function Quote() {
  return (
    <>
      <TestCard
        title="Lead script — quote form with instant redirect"
        what="A second form on the site with its own id and different field names. It jumps to a thank-you page the moment it is submitted, which is the hardest case for a script that has to send data as the page is leaving."
        needs="Lead script ON."
        steps={[
          "Fill in the form and press Request quote. You land on the thank-you page straight away.",
          "Open the test panel → Sent to CRM. The log survives the redirect.",
          "In the CRM, this form shows up separately as 'quote-form' and needs its own mapping (first_name, last_name, email_address, phone_number, street, city, state, zip).",
        ]}
        expect={[
          "The submission reaches the CRM even though the page left immediately.",
          "It fails until 'quote-form' is mapped, even if 'contact-form' is already mapped.",
          "After mapping: address fields land in the prospect's address, project details in Intake Notes.",
        ]}
      />
      <AdLinks path="/quote" />
      <section className="card">
        <h2>Request a quote</h2>
        <form
          id="quote-form"
          className="site-form"
          onSubmit={(e) => {
            e.preventDefault();
            // Leave the page right away, as a form with a redirect would.
            window.location.assign("/thanks");
          }}
        >
          <div className="two">
            <label>First name<input name="first_name" autoComplete="given-name" required /></label>
            <label>Last name<input name="last_name" autoComplete="family-name" /></label>
          </div>
          <label>Email<input name="email_address" type="email" autoComplete="email" /></label>
          <label>Phone<input name="phone_number" type="tel" autoComplete="tel" /></label>
          <label>Street address<input name="street" autoComplete="address-line1" /></label>
          <div className="three-in">
            <label>City<input name="city" autoComplete="address-level2" /></label>
            <label>State<input name="state" autoComplete="address-level1" /></label>
            <label>ZIP<input name="zip" autoComplete="postal-code" /></label>
          </div>
          <label>Project details<textarea name="project_details" rows={4} /></label>
          <fieldset>
            <legend>Roof type</legend>
            <label className="check"><input type="radio" name="roof_type" value="Shingle" /> Shingle</label>
            <label className="check"><input type="radio" name="roof_type" value="Metal" /> Metal</label>
            <label className="check"><input type="radio" name="roof_type" value="Flat" /> Flat</label>
          </fieldset>
          <button type="submit" className="btn">Request quote</button>
        </form>
      </section>
    </>
  );
}
