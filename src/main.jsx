import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { installMonitor } from "./monitor";
import { loadCrmScripts } from "./scripts";
import App from "./App";
import "./styles.css";

// Order matters: start recording first, then load the CRM scripts, so the
// panel shows every request they make.
installMonitor();
loadCrmScripts();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
