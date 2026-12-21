import { useState } from "react";
import { config, envDefaults, getOverrides, saveOverrides } from "../config";

const FIELDS = [
  {
    key: "crmOrigin",
    label: "CRM address",
    hint: "For example https://your-crm.example.com — no slash at the end.",
    placeholder: "https://",
  },
  {
    key: "formKey",
    label: "Lead form key",
    hint: 'CRM → Settings → Lead Capture → Lead Forms → Install & share. Copy the value inside data-crm-form="…". It is the form\'s link name or its token.',
  },
  {
    key: "formToken",
    label: "Lead form token (optional)",
    hint: 'Only if the form key above is a link name. In the "Embed (iframe)" code, copy the long value after id="crm-form-". It lets the iframe page behave exactly like the real snippet.',
  },
  {
    key: "scriptToken",
    label: "Lead script token",
    hint: 'CRM → Settings → Lead Capture → Lead Scripts. In the install snippet, copy the value inside data-token="…".',
  },
];

export default function Setup() {
  const [values, setValues] = useState(() => ({ ...Object.fromEntries(FIELDS.map((f) => [f.key, ""])), ...getOverrides() }));

  const save = (e) => {
    e.preventDefault();
    saveOverrides(values);
    window.location.reload();
  };

  return (
    <section className="card">
      <p className="eyebrow">Setup</p>
      <h1>Connect this site to your CRM</h1>
      <p>
        Values typed here are saved in this browser only and take priority over the values built into the site. Leave a
        box empty to use the built-in value. The two tokens end up in the page's code, the same as on any website that
        uses these snippets, so only use a test form and a test script.
      </p>
      <form className="site-form" onSubmit={save}>
        {FIELDS.map((f) => (
          <label key={f.key}>
            {f.label}
            <input
              value={values[f.key] || ""}
              placeholder={f.placeholder || ""}
              onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
              spellCheck={false}
              autoComplete="off"
            />
            <small>
              {f.hint}{" "}
              {envDefaults[f.key] ? "A built-in value exists." : "No built-in value."}{" "}
              In use now: <code>{config[f.key] ? (/token/i.test(f.key) ? `${config[f.key].slice(0, 6)}…` : config[f.key]) : "nothing"}</code>
            </small>
          </label>
        ))}
        <div className="cta-row">
          <button type="submit" className="btn">Save and reload</button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              saveOverrides({});
              window.location.reload();
            }}
          >
            Clear what I typed
          </button>
        </div>
      </form>
    </section>
  );
}
