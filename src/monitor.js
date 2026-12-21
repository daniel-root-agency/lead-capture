// Records everything this page sends to the CRM, so the tester can see
// "what goes" without opening the browser's developer tools.
// Must be installed before the CRM scripts load (see main.jsx).
// The log is kept in sessionStorage so it survives page reloads and redirects.

import { config } from "./config";

const LOG_KEY = "testsite.log";
const MAX_ENTRIES = 40;

function readLog() {
  try {
    return JSON.parse(window.sessionStorage.getItem(LOG_KEY) || "[]") || [];
  } catch {
    return [];
  }
}

function writeLog(entries) {
  try {
    window.sessionStorage.setItem(LOG_KEY, JSON.stringify(entries.slice(-MAX_ENTRIES)));
  } catch {
    /* storage full or blocked: the log is a convenience only */
  }
  window.dispatchEvent(new Event("testsite:log"));
}

function add(entry) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  writeLog([...readLog(), { id, at: new Date().toISOString(), page: window.location.pathname, ...entry }]);
  return id;
}

function update(id, patch) {
  writeLog(readLog().map((e) => (e.id === id ? { ...e, ...patch } : e)));
}

export function getLog() {
  return readLog();
}

export function clearLog() {
  writeLog([]);
}

function isCrmUrl(url) {
  const u = String(url || "");
  if (config.crmOrigin && u.startsWith(config.crmOrigin)) return true;
  return /\/api\/(public\/lead-forms|public\/referrals|webhooks)\//.test(u);
}

// Long hex tokens are credentials: show only the first characters.
function maskUrl(url) {
  return String(url).replace(/[0-9a-f]{40,}/gi, (t) => `${t.slice(0, 6)}…`);
}

function parseBody(body) {
  if (typeof body !== "string") return body == null ? null : "(non-text body)";
  try {
    return JSON.parse(body);
  } catch {
    return body.slice(0, 2000);
  }
}

export function installMonitor() {
  if (window.__testsiteMonitor) return;
  window.__testsiteMonitor = true;

  // fetch
  const originalFetch = window.fetch;
  if (typeof originalFetch === "function") {
    window.fetch = function (input, init) {
      const url = typeof input === "string" ? input : (input && input.url) || String(input);
      if (!isCrmUrl(url)) return originalFetch.apply(this, arguments);
      const method = ((init && init.method) || "GET").toUpperCase();
      const id = add({ via: "fetch", method, url: maskUrl(url), body: parseBody(init && init.body), status: "sent" });
      const promise = originalFetch.apply(this, arguments);
      promise.then(
        (res) => {
          const clone = res.clone();
          clone
            .text()
            .then((text) => update(id, { status: res.status, response: parseBody(text) }))
            .catch(() => update(id, { status: res.status }));
        },
        (err) => update(id, { status: `failed: ${err && err.message ? err.message : "network error"}` }),
      );
      return promise;
    };
  }

  // XMLHttpRequest
  const open = XMLHttpRequest.prototype.open;
  const send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (method, url) {
    this.__ts = { method: String(method || "GET").toUpperCase(), url: String(url) };
    return open.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function (body) {
    const meta = this.__ts;
    if (meta && isCrmUrl(meta.url)) {
      const id = add({ via: "xhr", method: meta.method, url: maskUrl(meta.url), body: parseBody(body), status: "sent" });
      this.addEventListener("loadend", () => update(id, { status: this.status || "failed", response: parseBody(this.responseText) }));
    }
    return send.apply(this, arguments);
  };

  // sendBeacon (the response is never visible to the page)
  if (navigator.sendBeacon) {
    const beacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function (url, data) {
      if (isCrmUrl(url)) {
        const record = (body) => add({ via: "beacon", method: "POST", url: maskUrl(url), body, status: "sent (no reply visible)" });
        if (data && typeof data.text === "function") data.text().then((t) => record(parseBody(t))).catch(() => record("(unreadable)"));
        else record(parseBody(data));
      }
      return beacon(url, data);
    };
  }

  // Messages between this page and an embedded CRM iframe.
  window.addEventListener("message", (event) => {
    const d = event.data;
    if (!d || typeof d !== "object" || typeof d.type !== "string") return;
    if (!/^crm-/.test(d.type)) return;
    const copy = { ...d };
    if (typeof copy.token === "string") copy.token = maskUrl(copy.token);
    add({ via: "message", method: "MSG", url: `${d.type} (from ${event.origin})`, body: copy, status: "received" });
  });
}
