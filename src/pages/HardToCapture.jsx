import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import TestCard from "../components/TestCard";
import Sent from "../components/Sent";

// 1. Fields with no name attribute — typical of React forms that keep values
//    in state. The lead script skips any field without a name.
function NoNameForm() {
  const [v, setV] = useState({ name: "", email: "", phone: "" });
  const [sent, setSent] = useState(false);
  return (
    <section className="card">
      <h2>1. Fields with no name</h2>
      <p className="muted">Form id <code>no-name-form</code>. The boxes have labels but no <code>name</code> attribute, as in many React forms.</p>
      <form id="no-name-form" className="site-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <label>Your name<input value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} /></label>
        <label>Email<input type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} /></label>
        <label>Phone<input type="tel" value={v.phone} onChange={(e) => setV({ ...v, phone: e.target.value })} /></label>
        <button type="submit" className="btn">Send</button>
      </form>
      <Sent show={sent} onReset={() => setSent(false)} />
      <p className="expect">Expect: the script sends an empty field list, or nothing. No lead.</p>
    </section>
  );
}

// 2. A form sent by code. form.submit() does not fire the "submit" event the
//    lead script listens for; form.requestSubmit() does. Both target a hidden
//    frame pointed at about:blank, so the data goes nowhere.
function CodeSubmitForm() {
  const ref = useRef(null);
  const [sent, setSent] = useState("");
  return (
    <section className="card">
      <h2>2. Form sent by code</h2>
      <p className="muted">Form id <code>code-submit-form</code>. Some sites and plugins send the form from their own code instead of a normal Send button.</p>
      <form id="code-submit-form" ref={ref} className="site-form" action="about:blank" method="get" target="code-submit-sink" onSubmit={() => setSent("requestSubmit")}>
        <label>Your name<input name="your-name" /></label>
        <label>Email<input name="your-email" type="email" /></label>
        <label>Phone<input name="your-tel" type="tel" /></label>
        <div className="cta-row">
          <button type="button" className="btn" onClick={() => { ref.current.submit(); setSent("submit"); }}>
            Send with form.submit()
          </button>
          <button type="button" className="btn ghost" onClick={() => ref.current.requestSubmit()}>
            Send with form.requestSubmit()
          </button>
        </div>
      </form>
      <iframe name="code-submit-sink" title="hidden" style={{ display: "none" }} />
      <Sent show={!!sent} onReset={() => setSent("")}>Sent with {sent === "submit" ? "form.submit()" : "form.requestSubmit()"}.</Sent>
      <p className="expect">Expect: form.submit() is missed by the script (nothing in the panel). form.requestSubmit() is captured.</p>
    </section>
  );
}

// 3. No <form> element at all: inputs in a div and a button that "sends" with
//    code. The lead script only watches real forms.
function NoFormTag() {
  const box = useRef(null);
  const [sent, setSent] = useState(false);
  return (
    <section className="card">
      <h2>3. No form tag</h2>
      <p className="muted">Container id <code>no-form-tag</code>. Named boxes and a button, but no <code>&lt;form&gt;</code>, as some site builders and custom pages do.</p>
      <div id="no-form-tag" ref={box} className="site-form">
        <label>Your name<input name="your-name" /></label>
        <label>Email<input name="your-email" type="email" /></label>
        <label>Phone<input name="your-tel" type="tel" /></label>
        <button
          type="button"
          className="btn"
          onClick={() => {
            // A real site would send these values to its own server here.
            setSent(true);
          }}
        >
          Send
        </button>
      </div>
      <Sent show={sent} onReset={() => setSent(false)} />
      <p className="expect">Expect: nothing sent to the CRM. No lead.</p>
    </section>
  );
}

// 4. A form inside a frame, standing in for a third-party form (HubSpot,
//    Typeform, Google Forms). The lead script is on this page, not in the frame.
const FRAME_DOC = `<!doctype html><html><head><meta charset="utf-8"><style>
body{font-family:system-ui,sans-serif;margin:0;padding:16px;background:#f7f7fb;color:#222}
label{display:grid;gap:4px;margin-bottom:10px;font-weight:600;font-size:14px}
input{font:inherit;padding:8px;border:1px solid #bbb;border-radius:6px}
button{font:inherit;padding:8px 14px;border:0;border-radius:6px;background:#5b3cc4;color:#fff}
p{font-size:13px;color:#555}</style></head><body>
<p>Pretend third-party form (another company's form shown in a frame).</p>
<form id="third-party-form" onsubmit="event.preventDefault();this.innerHTML='<p>Thanks! (sent to the other company, not to the CRM)</p>'">
<label>Name<input name="name"></label>
<label>Email<input name="email" type="email"></label>
<label>Phone<input name="phone" type="tel"></label>
<button type="submit">Submit</button></form></body></html>`;

function ThirdPartyFrame() {
  return (
    <section className="card">
      <h2>4. Third-party form in a frame</h2>
      <p className="muted">Form id <code>third-party-form</code>, inside a frame. A stand-in for a form another company hosts; a real one would sit on that company's own address.</p>
      <iframe title="Third-party form" srcDoc={FRAME_DOC} style={{ width: "100%", maxWidth: 520, height: 320, border: "1px solid var(--line)", borderRadius: 8 }} />
      <p className="expect">Expect: nothing sent to the CRM. The script cannot see inside the frame.</p>
    </section>
  );
}

// 5. A pop-up form that appears later. It is added to the page after it has
//    loaded, outside the main content.
function PopupForm() {
  const [open, setOpen] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (countdown === null) return undefined;
    if (countdown <= 0) {
      setOpen(true);
      setCountdown(null);
      return undefined;
    }
    const t = window.setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  return (
    <section className="card">
      <h2>5. Pop-up form that appears later</h2>
      <p className="muted">Form id <code>popup-form</code>. Added to the page only when the pop-up opens, like an exit-intent or timed offer.</p>
      <div className="cta-row">
        <button type="button" className="btn" onClick={() => setOpen(true)}>Open pop-up now</button>
        <button type="button" className="btn ghost" onClick={() => setCountdown(5)}>
          {countdown !== null ? `Opening in ${countdown}…` : "Open pop-up in 5 seconds"}
        </button>
      </div>
      <Sent show={sent} onReset={() => setSent(false)} />
      <p className="expect">Expect: captured like any other form (the script listens on the whole page).</p>
      {open &&
        createPortal(
          <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="popup-title">
            <div className="modal">
              <h2 id="popup-title">Wait! Get 10% off your roof</h2>
              <form
                id="popup-form"
                className="site-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  setSent(true);
                }}
              >
                <label>Your name<input name="popup_name" autoFocus /></label>
                <label>Phone<input name="popup_phone" type="tel" /></label>
                <label>Email<input name="popup_email" type="email" /></label>
                <div className="cta-row">
                  <button type="submit" className="btn">Claim offer</button>
                  <button type="button" className="btn ghost" onClick={() => setOpen(false)}>No thanks</button>
                </div>
              </form>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}

export default function HardToCapture() {
  return (
    <>
      <TestCard
        title="Lead script — forms it may not see"
        what="Five common ways a website builds a form that a page-watching script can miss. If the script misses a form, the visitor's lead never reaches the CRM."
        needs="Lead script ON."
        steps={[
          "Use a different email and phone for each form.",
          "Fill in one form at a time and send it.",
          "After each one, check the test panel → Sent to CRM: did anything leave the browser?",
          "For any form that did send, check the script's Submissions in the CRM.",
        ]}
        expect={[
          "1, 2 (form.submit) and 3: nothing usable reaches the CRM.",
          "2 (requestSubmit) and 5: captured normally; they then need mapping.",
          "4: nothing reaches the CRM.",
        ]}
      />
      <NoNameForm />
      <CodeSubmitForm />
      <NoFormTag />
      <ThirdPartyFrame />
      <PopupForm />
    </>
  );
}
