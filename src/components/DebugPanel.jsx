import { useEffect, useState } from "react";
import { config } from "../config";
import { getSettings, saveSettings } from "../settings";
import { loaded } from "../scripts";
import { getLog, clearLog } from "../monitor";
import { addressTags, storedTracking, clearStoredTracking } from "../tracking";

const OPEN_KEY = "testsite.panelOpen";

function Json({ value }) {
  if (value == null) return <span className="muted">nothing</span>;
  return <pre>{typeof value === "string" ? value : JSON.stringify(value, null, 2)}</pre>;
}

function Switch({ label, hint, checked, onChange }) {
  return (
    <label className="switch">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>
        <strong>{label}</strong>
        <small>{hint}</small>
      </span>
    </label>
  );
}

export default function DebugPanel() {
  const [open, setOpen] = useState(() => window.localStorage.getItem(OPEN_KEY) !== "0");
  const [tab, setTab] = useState("sent");
  const [, tick] = useState(0);
  const settings = getSettings();

  // The CRM scripts write cookies and storage on their own schedule, so the
  // panel simply re-reads once a second and whenever the log changes.
  useEffect(() => {
    const refresh = () => tick((n) => n + 1);
    const timer = window.setInterval(refresh, 1000);
    window.addEventListener("testsite:log", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("testsite:log", refresh);
    };
  }, []);

  const toggleOpen = () => {
    window.localStorage.setItem(OPEN_KEY, open ? "0" : "1");
    setOpen(!open);
  };

  const change = (patch) => {
    saveSettings(patch);
    window.location.reload();
  };

  const log = getLog().slice().reverse();
  const tags = addressTags();
  const stored = storedTracking();
  const sentCount = log.filter((e) => e.via !== "message").length;

  return (
    <aside className={open ? "panel open" : "panel"} aria-label="Test panel">
      <button type="button" className="panel-toggle" onClick={toggleOpen}>
        {open ? "Hide test panel ▾" : `Show test panel ▴ (${sentCount} sent)`}
      </button>
      {open && (
        <div className="panel-body">
          <div className="panel-tabs" role="tablist">
            {[
              ["sent", `Sent to CRM (${sentCount})`],
              ["tracking", "Tracking"],
              ["switches", "Switches"],
            ].map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>

          {tab === "sent" && (
            <div className="panel-pane">
              <div className="pane-head">
                <p className="muted">
                  Everything this site sent to the CRM, newest first. A form inside an iframe sends from the CRM's own
                  page, so it does not appear here.
                </p>
                <button type="button" onClick={clearLog}>Clear</button>
              </div>
              {log.length === 0 && <p className="muted">Nothing sent yet.</p>}
              {log.map((e) => (
                <details key={e.id} className="log-row">
                  <summary>
                    <span className={`pill ${String(e.status).startsWith("2") ? "ok" : /^(4|5|failed)/.test(String(e.status)) ? "bad" : ""}`}>{String(e.status)}</span>
                    <span className="pill">{e.via}</span>
                    <code>{e.method} {e.url.replace(config.crmOrigin, "")}</code>
                    <small>{new Date(e.at).toLocaleTimeString()} · from {e.page}</small>
                  </summary>
                  <h4>What was sent</h4>
                  <Json value={e.body} />
                  {e.response !== undefined && (
                    <>
                      <h4>What came back</h4>
                      <Json value={e.response} />
                    </>
                  )}
                </details>
              ))}
            </div>
          )}

          {tab === "tracking" && (
            <div className="panel-pane grid">
              <div>
                <h4>Tags in this page's address</h4>
                <Json value={Object.keys(tags).length ? tags : null} />
                <button
                  type="button"
                  onClick={() => {
                    clearStoredTracking();
                    window.location.href = window.location.pathname;
                  }}
                >
                  Forget me (clear stored tracking and tags)
                </button>
              </div>
              <div>
                <h4>Stored by the tracking snippet</h4>
                <small>cookie and local storage "_lta"</small>
                <Json value={stored.trackingSnippet.liveValue || stored.trackingSnippet.localStorage || stored.trackingSnippet.cookie} />
              </div>
              <div>
                <h4>Stored by the lead script</h4>
                <small>cookie and session storage "_lsc_a"</small>
                <Json value={stored.leadScript.sessionStorage || stored.leadScript.cookie} />
              </div>
            </div>
          )}

          {tab === "switches" && (
            <div className="panel-pane grid">
              <div>
                <h4>What is on the site</h4>
                <Switch
                  label="Tracking snippet on every page"
                  hint={loaded.trackingSnippet ? "Loaded on this page." : "Not loaded on this page."}
                  checked={settings.trackingSnippet}
                  onChange={(v) => change({ trackingSnippet: v })}
                />
                <Switch
                  label="Lead script on every page"
                  hint={loaded.leadScript ? "Loaded on this page." : config.scriptToken ? "Not loaded on this page." : "No script token set (see Setup)."}
                  checked={settings.leadScript}
                  onChange={(v) => change({ leadScript: v })}
                />
              </div>
              <div>
                <h4>How links behave</h4>
                <label className="switch">
                  <input type="radio" name="nav" checked={settings.navMode === "reload"} onChange={() => change({ navMode: "reload" })} />
                  <span><strong>Full page reload</strong><small>Like WordPress and most marketing sites.</small></span>
                </label>
                <label className="switch">
                  <input type="radio" name="nav" checked={settings.navMode === "spa"} onChange={() => change({ navMode: "spa" })} />
                  <span><strong>No reload</strong><small>Like a React or Next.js site.</small></span>
                </label>
              </div>
              <div>
                <h4>Connected to</h4>
                <small>CRM</small>
                <p><code>{config.crmOrigin || "not set"}</code></p>
                <small>Form key</small>
                <p><code>{config.formKey || "not set"}</code></p>
                <small>Script token</small>
                <p><code>{config.scriptToken ? `${config.scriptToken.slice(0, 6)}…` : "not set"}</code></p>
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
