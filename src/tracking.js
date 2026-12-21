// Helpers for reading and clearing what the CRM scripts stored in this browser.

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
export const CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid", "dclid", "fbclid", "msclkid", "ttclid", "li_fat_id", "twclid", "epik"];

// Names the CRM scripts store under (fixed in the CRM's code).
const TRACKER_KEY = "_lta"; // tracking snippet: cookie + localStorage
const SCRIPT_KEY = "_lsc_a"; // lead script: cookie + sessionStorage

export function addressTags() {
  const params = new URLSearchParams(window.location.search);
  const out = {};
  for (const key of [...UTM_KEYS, ...CLICK_ID_KEYS]) {
    const v = params.get(key);
    if (v) out[key] = v;
  }
  return out;
}

function readCookie(name) {
  const hit = document.cookie.split(";").map((p) => p.trim()).find((p) => p.startsWith(`${name}=`));
  if (!hit) return null;
  try {
    return JSON.parse(decodeURIComponent(hit.slice(name.length + 1)));
  } catch {
    return "(unreadable)";
  }
}

function readStore(store, name) {
  try {
    const raw = store.getItem(name);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function storedTracking() {
  let live = null;
  try {
    if (window.LeadAttribution && typeof window.LeadAttribution.getAttribution === "function") {
      live = window.LeadAttribution.getAttribution();
    }
  } catch {
    live = null;
  }
  return {
    trackingSnippet: {
      cookie: readCookie(TRACKER_KEY),
      localStorage: readStore(window.localStorage, TRACKER_KEY),
      liveValue: live,
    },
    leadScript: {
      cookie: readCookie(SCRIPT_KEY),
      sessionStorage: readStore(window.sessionStorage, SCRIPT_KEY),
    },
  };
}

function deleteCookie(name) {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = ["", host];
  for (let i = 0; i < parts.length - 1; i++) domains.push(`.${parts.slice(i).join(".")}`);
  for (const d of domains) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
  }
}

// Makes this browser look like a first-time visitor again.
export function clearStoredTracking() {
  for (const name of [TRACKER_KEY, SCRIPT_KEY, "_lta_t"]) deleteCookie(name);
  try {
    window.localStorage.removeItem(TRACKER_KEY);
    window.sessionStorage.removeItem(SCRIPT_KEY);
  } catch {
    /* ignore */
  }
}
