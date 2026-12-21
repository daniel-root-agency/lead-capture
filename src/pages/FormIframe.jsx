import { useEffect, useRef, useState } from "react";
import TestCard from "../components/TestCard";
import AdLinks from "../components/AdLinks";
import { config } from "../config";
import { loadFormEmbedScript } from "../scripts";

// Reproduces the CRM's "Embed (iframe)" snippet: an iframe that loads the form
// by its key, plus a listener that resizes the iframe when the form reports
// its height. The listener matches on the form's TOKEN, as the real snippet does.
function OfficialIframe() {
  const frameRef = useRef(null);
  const [height, setHeight] = useState(null);
  const [reported, setReported] = useState(null);
  const token = config.formToken || config.formKey;

  useEffect(() => {
    const onMessage = (e) => {
      const d = e.data;
      if (!d || d.type !== "crm-form-height") return;
      setReported({ key: String(d.token).length > 30 ? "the form's token" : String(d.token), height: d.height });
      if (d.token === token && frameRef.current) {
        frameRef.current.style.height = `${d.height}px`;
      }
    };
    window.addEventListener("message", onMessage);
    const timer = window.setInterval(() => {
      if (frameRef.current) setHeight(Math.round(frameRef.current.getBoundingClientRect().height));
    }, 500);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearInterval(timer);
    };
  }, [token]);

  const cutOff = reported && height !== null && height < reported.height - 2;
  return (
    <>
      <p className={cutOff ? "notice bad" : "notice"}>
        Iframe height now: <strong>{height ?? "…"}px</strong>. Height the form asked for:{" "}
        <strong>{reported ? `${reported.height}px` : "no message yet"}</strong>
        {reported && <> (message tagged with {reported.key})</>}.
        {cutOff && " The iframe did not resize, so the bottom of the form is cut off."}
      </p>
      <iframe
        ref={frameRef}
        src={`${config.crmOrigin}/embed/f/${encodeURIComponent(config.formKey)}?embed=1`}
        style={{ width: "100%", border: 0, minHeight: 480 }}
        loading="lazy"
        title="CRM lead form"
        id={`crm-form-${token}`}
      />
    </>
  );
}

export default function FormIframe() {
  const [mode, setMode] = useState("official");
  useEffect(() => {
    if (mode === "script") loadFormEmbedScript();
  }, [mode]);

  const ready = config.crmOrigin && config.formKey;
  return (
    <>
      <TestCard
        title="CRM lead form — iframe embed"
        what="The CRM's form shown inside a frame. A frame is a separate page, so it cannot see this page's address or anything this page stored."
        needs="run once with the tracking snippet off and once with it on. The snippet is what passes this page's tracking into the frame."
        steps={[
          "Arrive with an ad link below.",
          "Check the height line above the form: does the frame grow to fit the form?",
          "Fill in the form inside the frame and press Send.",
          "What the frame sends is not visible in the test panel. Check the form's Submissions log in the CRM instead.",
        ]}
        expect={[
          "A new prospect is created.",
          "Tracking snippet off: is the source blank on the lead?",
          "Tracking snippet on: does the source from this page's address reach the lead?",
          "If the form has a link name: does the frame stay at 480px with the Send button hidden?",
        ]}
      />
      <AdLinks path="/form-iframe" />
      <section className="card">
        <div className="seg">
          <button type="button" className={mode === "official" ? "active" : ""} onClick={() => setMode("official")}>
            "Embed (iframe)" snippet
          </button>
          <button type="button" className={mode === "script" ? "active" : ""} onClick={() => setMode("script")}>
            JavaScript embed in iframe mode
          </button>
        </div>
        {!ready && <p className="notice warn">Set the CRM address and form key on the Setup page.</p>}
        {ready && mode === "official" && <OfficialIframe />}
        {ready && mode === "script" && (
          // data-mode="iframe" tells the embed script to build the iframe itself.
          <div key="script" data-crm-form={config.formKey} data-mode="iframe" />
        )}
      </section>
    </>
  );
}
