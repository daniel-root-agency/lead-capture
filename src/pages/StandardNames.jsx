import { useState } from "react";
import TestCard from "../components/TestCard";
import Sent from "../components/Sent";

export default function StandardNames() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  return (
    <>
      <TestCard
        title="Lead script — standard field names"
        what="Two forms whose boxes already use obvious names. They show whether the CRM recognises common names on its own or still needs mapping."
        needs="Lead script ON. Do not map these forms before the first send."
        steps={[
          "Send form 1 with a name, email and phone.",
          "Send form 2 with only a one-word first name (for example Pat) and a phone.",
          "Check each in the script's Submissions before mapping, then map and send again.",
        ]}
        expect={[
          "Form 1: fails before mapping even though the boxes are called name, email and phone (the script recognises nothing on its own).",
          "Form 2 after mapping: the lead's first name is Pat and the last name is empty.",
        ]}
      />
      <section className="card">
        <h2>1. Boxes named name, email, phone</h2>
        <p className="muted">Form id <code>standard-names-form</code>.</p>
        {a ? (
          <Sent show onReset={() => setA(false)} />
        ) : (
          <form id="standard-names-form" className="site-form" onSubmit={(e) => { e.preventDefault(); setA(true); }}>
            <label>Name<input name="name" /></label>
            <label>Email<input name="email" type="email" /></label>
            <label>Phone<input name="phone" type="tel" /></label>
            <button type="submit" className="btn">Send</button>
          </form>
        )}
      </section>
      <section className="card">
        <h2>2. Separate first and last name</h2>
        <p className="muted">Form id <code>first-last-form</code>.</p>
        {b ? (
          <Sent show onReset={() => setB(false)} />
        ) : (
          <form id="first-last-form" className="site-form" onSubmit={(e) => { e.preventDefault(); setB(true); }}>
            <div className="two">
              <label>First name<input name="fname" /></label>
              <label>Last name<input name="lname" /></label>
            </div>
            <label>Phone<input name="mobile" type="tel" /></label>
            <label>Email<input name="mail" type="email" /></label>
            <button type="submit" className="btn">Send</button>
          </form>
        )}
      </section>
    </>
  );
}
