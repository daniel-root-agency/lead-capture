import { useEffect } from "react";
import TestCard from "../components/TestCard";
import AdLinks from "../components/AdLinks";
import { config } from "../config";
import { loadFormEmbedScript } from "../scripts";

export default function FormInline() {
  useEffect(() => {
    loadFormEmbedScript();
  }, []);

  return (
    <>
      <TestCard
        title="CRM lead form — JavaScript embed"
        what="The CRM's form drawn directly into this page, using the 'Embed (JavaScript)' code from the form's Install & share box."
        needs="none for a basic test. Turn the tracking snippet on to test a visitor who landed on another page first. Turn the lead script off unless you want to see what it does to this form."
        steps={[
          "Arrive with an ad link below, or land on Home from an ad and come here through the menu.",
          "Fill in the form and press Send.",
          "Open the test panel → Sent to CRM to see exactly what left the browser.",
        ]}
        expect={[
          "A new prospect with the name, phone and email you typed.",
          "Marketing Source shows source / medium / campaign from the address.",
          "Lead Source: note whether it is filled or blank.",
          "The form's Submissions log shows the entry as Created.",
        ]}
      />
      <AdLinks path="/form-inline" />
      <section className="card">
        <h2>Get a free quote</h2>
        {config.formKey ? (
          // The embed script looks for this attribute and builds the form inside the div.
          <div data-crm-form={config.formKey} />
        ) : (
          <p className="notice warn">No form key set. Add it on the Setup page.</p>
        )}
      </section>
    </>
  );
}
