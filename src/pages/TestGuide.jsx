import A from "../components/A";
import { PRESETS } from "../presets";

const google = PRESETS[0].query;
const facebook = PRESETS[1].query;

const FORM_TESTS = [
  { n: "F1", name: "All tags, land on the form page", sw: "Snippet off", go: `/form-inline?${google}`, check: "All five UTM fields and the Google click id are on the lead. Marketing Source is set. Is Lead Source set?" },
  { n: "F2", name: "Each source", sw: "Snippet off", go: "/form-inline", check: "Use the ad links on the page one by one (Facebook, Bing, email, social). Each lead shows the matching source." },
  { n: "F3", name: "No tags", sw: "Snippet off", go: "/form-inline", check: "Lead is created. Source is blank. Nothing breaks." },
  { n: "F4", name: "Partial tags", sw: "Snippet off", go: "/form-inline?utm_campaign=only-campaign", check: "Whatever was present is saved." },
  { n: "F5", name: "Land on Home, submit on the form page", sw: "Snippet off, then on", go: `/?${google}`, check: "Go from Home to the form through the menu. Off: is the source lost? On: is it kept?" },
  { n: "F6", name: "Same journey on a no-reload site", sw: "Links: no reload", go: `/?${google}`, check: "Same as F5 with 'No reload' links. Does the result differ?" },
  { n: "F7", name: "Capitals and spaces", sw: "Snippet off", go: "/form-inline?utm_source=Facebook&utm_medium=CPC", check: "Is 'Facebook' stored the same as 'facebook'?" },
  { n: "F8", name: "Same person, two sources", sw: "Snippet off", go: `/form-inline?${google}`, check: `Submit, then arrive again with the Facebook link and submit the same email and phone. One lead only. Which source is kept?` },
  { n: "F9", name: "Returning visitor, two ads", sw: "Snippet on", go: `/?${google}`, check: "Land from Google, then later land on Services from Facebook, then submit. The lead should show first touch Google and last touch Facebook." },
  { n: "F10", name: "Iframe embed", sw: "Snippet off, then on", go: `/form-iframe?${google}`, check: "Does the frame resize? Does the source reach the lead in each case?" },
  { n: "F11", name: "Shareable link", sw: "—", go: "/form-hosted", check: "The form on the CRM's own page saves the tags from its own address." },
  { n: "F12", name: "Phone browser", sw: "—", go: "/form-inline", check: "Repeat F1 on a phone. Same result." },
  { n: "F13", name: "Spam trap", sw: "—", go: "/form-inline", check: "Submit within 2 seconds of the page loading. The visitor sees 'Thanks' but the CRM logs it as spam and creates no lead." },
];

const SCRIPT_TESTS = [
  { n: "S1", name: "First submission, nothing mapped", sw: "Lead script on", go: "/contact", check: "Logged as an error; no prospect. Note that it cannot be replayed." },
  { n: "S2", name: "After mapping", sw: "Lead script on", go: `/contact?${facebook}`, check: "Prospect created with name, email, phone. Other fields in Intake Notes. Lead Source 'Facebook Ads'." },
  { n: "S3", name: "Second form needs its own mapping", sw: "Lead script on", go: "/quote", check: "Fails until 'quote-form' is mapped separately." },
  { n: "S4", name: "Form that redirects at once", sw: "Lead script on", go: "/quote", check: "The submission still arrives after the instant redirect." },
  { n: "S5", name: "Land on Home, submit on Contact", sw: "Lead script on", go: `/?${google}`, check: "The script remembers the tags from Home. Lead shows the Google source." },
  { n: "S6", name: "Sensitive fields", sw: "Lead script on", go: "/checkout", check: "Password not sent. Are card number and security code sent and written into Intake Notes?" },
  { n: "S7", name: "Forms that are not leads", sw: "Lead script on", go: "/other-forms", check: "Search and login submissions reach the CRM. They should not become prospects." },
  { n: "S8", name: "Script plus CRM form on one page", sw: "Lead script on", go: "/form-inline", check: "The CRM form creates the lead. Does the script also send a second, empty submission that is logged as an error?" },
  { n: "S9", name: "Script plus tracking snippet", sw: "Both on", go: `/contact?${google}`, check: "The snippet adds hidden crm_ fields to the form. Do they show up as clutter in Intake Notes?" },
  { n: "S10", name: "Forwarding", sw: "Lead script on", go: "/contact", check: "With a destination URL set on the script: the submission's forwarding result shows OK or failed per URL." },
  { n: "S11", name: "Same person twice", sw: "Lead script on", go: "/contact", check: "Second submission with the same email is logged as a repeat; no second prospect." },
  { n: "S12", name: "Fields with no name", sw: "Lead script on", go: "/hard-to-capture", check: "Form 1: nothing usable reaches the CRM." },
  { n: "S13", name: "Form sent by code", sw: "Lead script on", go: "/hard-to-capture", check: "Form 2: form.submit() is missed; requestSubmit() is captured." },
  { n: "S14", name: "No form tag", sw: "Lead script on", go: "/hard-to-capture", check: "Form 3: nothing reaches the CRM." },
  { n: "S15", name: "Third-party form in a frame", sw: "Lead script on", go: "/hard-to-capture", check: "Form 4: nothing reaches the CRM." },
  { n: "S16", name: "Pop-up that appears later", sw: "Lead script on", go: "/hard-to-capture", check: "Form 5: captured; needs its own mapping." },
  { n: "S17", name: "Multi-step forms", sw: "Lead script on", go: "/multi-step", check: "A loses step 1; B sends everything once; C sends twice." },
  { n: "S18", name: "Form that rejects bad values", sw: "Lead script on", go: "/validation", check: "One submission per press of Send, including the rejected ones." },
  { n: "S19", name: "Several values under one name", sw: "Lead script on", go: "/field-types", check: "Are all ticked services and chosen days kept, or only one?" },
  { n: "S20", name: "Consent, spam trap, date, number, file", sw: "Lead script on", go: "/field-types", check: "Consent arrives as a note only; spam trap is copied when filled; file skipped." },
  { n: "S21", name: "Standard names without mapping", sw: "Lead script on", go: "/standard-names", check: "name / email / phone still fail until mapped." },
  { n: "S22", name: "Same form id on two pages", sw: "Lead script on", go: "/landing-a", check: "Mapping page B erases page A's mapping." },
  { n: "S23", name: "Mapping erased by a sparse submission", sw: "Lead script on", go: "/contact", check: "Map the Contact form, send once with phone empty, open the mapping and save. Is the phone mapping gone?" },
  { n: "S24", name: "Unusual data", sw: "Lead script on", go: "/data-tests", check: "Phone only, email only, invalid email, odd names and phones, long text, double-click." },
];

function Table({ rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>#</th><th>Test</th><th>Switches</th><th>Start</th><th>What to check in the CRM</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.n}>
              <td>{r.n}</td>
              <td>{r.name}</td>
              <td>{r.sw}</td>
              <td><a href={r.go}>Open</a></td>
              <td>{r.check}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TestGuide() {
  return (
    <>
      <section className="card">
        <p className="eyebrow">Test guide</p>
        <h1>How to test with this site</h1>
        <ol>
          <li>Do <A to="/setup">Setup</A> once, so the site knows your CRM, form and script.</li>
          <li>Open the test panel at the bottom of the page. Its three tabs show what was sent, what tracking is stored, and the switches.</li>
          <li>Before each test press <strong>Forget me</strong> on the Tracking tab, so you start as a new visitor.</li>
          <li>Use a new email and phone for each test (for example test+01@example.com), or the CRM will treat you as the same lead.</li>
          <li>After each test, find the lead in the CRM and compare it with "What was sent" in the panel.</li>
        </ol>
        <p className="muted">"Snippet" means the tracking snippet switch. Start links reload the page with the tags shown.</p>
      </section>
      <section className="card">
        <h2>Lead form tests</h2>
        <Table rows={FORM_TESTS} />
      </section>
      <section className="card">
        <h2>Lead script tests</h2>
        <Table rows={SCRIPT_TESTS} />
      </section>
    </>
  );
}
