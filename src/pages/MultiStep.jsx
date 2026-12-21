import { useState } from "react";
import TestCard from "../components/TestCard";
import Sent from "../components/Sent";

function Step1() {
  return (
    <>
      <label>Your name<input name="full_name" required /></label>
      <label>Phone<input name="phone_number" type="tel" required /></label>
    </>
  );
}
function Step2() {
  return (
    <>
      <label>Email<input name="email_address" type="email" /></label>
      <label>Street address<input name="street" /></label>
      <label>ZIP<input name="zip" /></label>
      <label>What do you need?<textarea name="project_details" rows={3} /></label>
    </>
  );
}

// A. The usual React way: each step replaces the last, so step 1's boxes are
//    gone from the page when the visitor presses Submit on step 2. The site
//    keeps step 1's values in memory; the lead script can only read what is
//    on the page.
function RemovedSteps() {
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  return (
    <section className="card">
      <h2>A. Earlier steps removed from the page</h2>
      <p className="muted">Form id <code>wizard-removed</code>. Typical React wizard: step 1's boxes disappear when step 2 appears.</p>
      {sent ? (
        <Sent show onReset={() => { setSent(false); setStep(1); }} />
      ) : (
        <form id="wizard-removed" className="site-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <p className="step">Step {step} of 2</p>
          {step === 1 ? <Step1 /> : <Step2 />}
          <div className="cta-row">
            {step === 1 ? (
              <button type="button" className="btn" onClick={() => setStep(2)}>Next</button>
            ) : (
              <>
                <button type="button" className="btn ghost" onClick={() => setStep(1)}>Back</button>
                <button type="submit" className="btn">Submit</button>
              </>
            )}
          </div>
        </form>
      )}
      <p className="expect">Expect: only step 2's fields reach the CRM. Name and phone from step 1 are missing.</p>
    </section>
  );
}

// B. Earlier steps hidden but kept on the page, so every box is still there
//    when the visitor presses Submit.
function HiddenSteps() {
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  return (
    <section className="card">
      <h2>B. Earlier steps hidden but kept</h2>
      <p className="muted">Form id <code>wizard-hidden</code>. Step 1's boxes are only hidden, not removed.</p>
      {sent ? (
        <Sent show onReset={() => { setSent(false); setStep(1); }} />
      ) : (
        <form id="wizard-hidden" className="site-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <p className="step">Step {step} of 2</p>
          <div hidden={step !== 1} className="site-form"><Step1 /></div>
          <div hidden={step !== 2} className="site-form"><Step2 /></div>
          <div className="cta-row">
            {step === 1 ? (
              <button type="button" className="btn" onClick={() => setStep(2)}>Next</button>
            ) : (
              <>
                <button type="button" className="btn ghost" onClick={() => setStep(1)}>Back</button>
                <button type="submit" className="btn">Submit</button>
              </>
            )}
          </div>
        </form>
      )}
      <p className="expect">Expect: all fields from both steps reach the CRM in one submission.</p>
    </section>
  );
}

// C. Each step is its own submit (some form builders save after every step).
function SubmitEachStep() {
  const [step, setStep] = useState(1);
  return (
    <section className="card">
      <h2>C. Every step is sent</h2>
      <p className="muted">Form id <code>wizard-each-step</code>. Pressing Next submits the form, as some builders do to save progress.</p>
      {step === 3 ? (
        <Sent show onReset={() => setStep(1)} />
      ) : (
        <form id="wizard-each-step" className="site-form" onSubmit={(e) => { e.preventDefault(); setStep(step + 1); }}>
          <p className="step">Step {step} of 2</p>
          {step === 1 ? <Step1 /> : <Step2 />}
          <button type="submit" className="btn">{step === 1 ? "Next" : "Submit"}</button>
        </form>
      )}
      <p className="expect">Expect: two submissions. Step 1 creates a lead with name and phone; step 2 has only email and address, so it matches nothing or fails. Check what ends up on the lead.</p>
    </section>
  );
}

export default function MultiStep() {
  return (
    <>
      <TestCard
        title="Lead script — multi-step forms"
        what="Three common ways a two-step form is built. They behave very differently for a script that copies the form when it is sent."
        needs="Lead script ON."
        steps={[
          "Fill in each form with a different email and phone.",
          "After each, check the test panel → Sent to CRM: how many submissions, and which fields?",
          "Map each form id in the CRM (full_name → Full Name, phone_number → Phone, email_address → Email, street, zip) and repeat.",
        ]}
        expect={[
          "A: step 1 data lost.",
          "B: everything in one submission.",
          "C: two submissions; step 2's email and address may never join the lead.",
        ]}
      />
      <RemovedSteps />
      <HiddenSteps />
      <SubmitEachStep />
    </>
  );
}
