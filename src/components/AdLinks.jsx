import { PRESETS } from "../presets";

// "Arrive from an ad" links. These always reload the page, because a real ad
// click is always a fresh page load.
export default function AdLinks({ path, title = "Arrive on this page from an ad" }) {
  return (
    <details className="ad-links">
      <summary>{title}</summary>
      <p className="muted">Each link reloads the page with tracking tags in the address, the way an ad click would.</p>
      <ul>
        {PRESETS.map((p) => (
          <li key={p.label}>
            <a href={p.query ? `${path}?${p.query}` : path}>{p.label}</a>
            <code>{p.query ? `?${p.query}` : "(no tags)"}</code>
          </li>
        ))}
      </ul>
    </details>
  );
}
