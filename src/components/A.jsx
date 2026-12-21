import { Link } from "react-router-dom";
import { settings } from "../settings";

// A site link that follows the "navigation" test switch:
// full page reload (like WordPress) or in-app navigation (like a React site).
export default function A({ to, children, className }) {
  if (settings.navMode === "spa") {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={to} className={className}>
      {children}
    </a>
  );
}
