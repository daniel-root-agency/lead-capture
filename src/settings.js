// Test switches. They are read once when a page loads, because a script that
// has been loaded cannot be unloaded — changing a switch reloads the page.

const LS_KEY = "testsite.settings";

const DEFAULTS = {
  // "reload": every link loads a fresh page, like WordPress and most marketing sites.
  // "spa": links change the page without reloading, like a React/Next.js site.
  navMode: "reload",
  // The CRM tracking snippet (/embed/track.js) on every page.
  trackingSnippet: false,
  // The CRM lead script (/embed/lead-scripts.js) on every page.
  leadScript: true,
};

export function getSettings() {
  try {
    return { ...DEFAULTS, ...(JSON.parse(window.localStorage.getItem(LS_KEY) || "{}") || {}) };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(next) {
  window.localStorage.setItem(LS_KEY, JSON.stringify({ ...getSettings(), ...next }));
}

export const settings = getSettings();
