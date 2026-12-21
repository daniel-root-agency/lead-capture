// Loads the CRM's scripts the same way a client's website would: a <script>
// tag in the page. Which ones load is decided by the switches in settings.js.

import { config } from "./config";
import { settings } from "./settings";

function addScript(src, attrs = {}) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const tag = document.createElement("script");
  tag.src = src;
  tag.async = true;
  for (const [k, v] of Object.entries(attrs)) tag.setAttribute(k, v);
  document.head.appendChild(tag);
}

export const loaded = { trackingSnippet: false, leadScript: false };

export function loadCrmScripts() {
  if (!config.crmOrigin) return;
  if (settings.trackingSnippet) {
    // Same as the snippet on Settings → Lead Capture → Lead Webhooks.
    addScript(`${config.crmOrigin}/embed/track.js`);
    loaded.trackingSnippet = true;
  }
  if (settings.leadScript && config.scriptToken) {
    // Same as the snippet on Settings → Lead Capture → Lead Scripts.
    addScript(`${config.crmOrigin}/embed/lead-scripts.js`, { "data-token": config.scriptToken });
    loaded.leadScript = true;
  }
}

// The form embed script is only needed on pages that show a CRM form.
export function loadFormEmbedScript() {
  if (!config.crmOrigin) return;
  addScript(`${config.crmOrigin}/embed/forms.js`);
}
