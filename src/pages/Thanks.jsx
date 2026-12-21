import A from "../components/A";

export default function Thanks() {
  return (
    <section className="card">
      <p className="eyebrow">Thank-you page</p>
      <h1>Thanks — we'll be in touch.</h1>
      <p>
        You were redirected here the moment the quote form was submitted. Open the test panel → Sent to CRM to confirm the
        lead script still managed to send the form's contents.
      </p>
      <A to="/quote" className="btn ghost">Back to the quote form</A>
    </section>
  );
}
