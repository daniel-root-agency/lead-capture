import { useLocation } from "react-router-dom";
import A from "./A";
import DebugPanel from "./DebugPanel";
import { config } from "../config";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { group: "CRM lead form" },
  { to: "/form-inline", label: "Form: JavaScript embed" },
  { to: "/form-iframe", label: "Form: iframe" },
  { to: "/form-hosted", label: "Form: shareable link" },
  { group: "Lead script (site's own forms)" },
  { to: "/contact", label: "Contact form" },
  { to: "/quote", label: "Quote form + redirect" },
  { to: "/checkout", label: "Checkout (sensitive fields)" },
  { to: "/other-forms", label: "Other forms" },
  { group: "Lead script — hard cases" },
  { to: "/hard-to-capture", label: "Forms it may not see" },
  { to: "/multi-step", label: "Multi-step forms" },
  { to: "/validation", label: "Form that rejects bad values" },
  { to: "/field-types", label: "Different kinds of field" },
  { to: "/standard-names", label: "Standard field names" },
  { to: "/landing-a", label: "Same form id: page A" },
  { to: "/landing-b", label: "Same form id: page B" },
  { to: "/data-tests", label: "Unusual data" },
  { group: "Testing" },
  { to: "/test-guide", label: "Test guide" },
  { to: "/setup", label: "Setup" },
];

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const missing = !config.crmOrigin || !config.formKey || !config.scriptToken;
  return (
    <div className="shell">
      <header className="site-header">
        <A to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">▲</span> Summit Demo Roofing
        </A>
        <span className="test-badge">Test site — not a real business</span>
      </header>
      <div className="body">
        <nav className="side-nav" aria-label="Pages">
          {NAV.map((item, i) =>
            item.group ? (
              <p key={i} className="nav-group">{item.group}</p>
            ) : (
              <A key={item.to} to={item.to} className={pathname === item.to ? "nav-link active" : "nav-link"}>
                {item.label}
              </A>
            ),
          )}
        </nav>
        <main className="content">
          {missing && (
            <div className="notice warn">
              Setup is incomplete, so some pages will not send anything yet. <A to="/setup">Open Setup</A> to add the CRM
              address, the form key and the script token.
            </div>
          )}
          {children}
        </main>
      </div>
      <DebugPanel />
    </div>
  );
}
