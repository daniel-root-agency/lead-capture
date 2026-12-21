// Where the CRM lives and which form / script this test site talks to.
// Values come from build-time env vars (VITE_*), and can be overridden in the
// browser on the /setup page (saved in localStorage, this browser only).

const LS_KEY = "testsite.config";

function readOverrides() {
  try {
    return JSON.parse(window.localStorage.getItem(LS_KEY) || "{}") || {};
  } catch {
    return {};
  }
}

const env = import.meta.env;
const overrides = readOverrides();
const pick = (key, envValue) => String(overrides[key] || envValue || "").trim();

export const config = {
  crmOrigin: pick("crmOrigin", env.VITE_CRM_ORIGIN).replace(/\/+$/, ""),
  formKey: pick("formKey", env.VITE_CRM_FORM_KEY),
  formToken: pick("formToken", env.VITE_CRM_FORM_TOKEN),
  scriptToken: pick("scriptToken", env.VITE_CRM_SCRIPT_TOKEN),
};

export const envDefaults = {
  crmOrigin: String(env.VITE_CRM_ORIGIN || ""),
  formKey: String(env.VITE_CRM_FORM_KEY || ""),
  formToken: String(env.VITE_CRM_FORM_TOKEN || ""),
  scriptToken: String(env.VITE_CRM_SCRIPT_TOKEN || ""),
};

export function getOverrides() {
  return readOverrides();
}

export function saveOverrides(values) {
  const clean = {};
  for (const [k, v] of Object.entries(values)) {
    if (String(v || "").trim()) clean[k] = String(v).trim();
  }
  window.localStorage.setItem(LS_KEY, JSON.stringify(clean));
}

export const hostedFormUrl = () =>
  config.crmOrigin && config.formKey ? `${config.crmOrigin}/embed/f/${encodeURIComponent(config.formKey)}` : "";
