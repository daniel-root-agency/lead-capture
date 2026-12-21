import { useState } from "react";
import TestCard from "../components/TestCard";

function Done({ show, children }) {
  return show ? <p className="notice ok">{children}</p> : null;
}

// Forms that are on almost every website but are NOT lead forms. The lead
// script watches every form on the page, so these show what it does with them.
export default function OtherForms() {
  const [done, setDone] = useState({});
  const finish = (key) => (e) => {
    e.preventDefault();
    setDone((d) => ({ ...d, [key]: true }));
  };

  return (
    <>
      <TestCard
        title="Lead script — forms that are not lead forms"
        what="A newsletter box with no form id, a site search box, and a login form. The lead script watches every form on a page, not only the contact form."
        needs="Lead script ON."
        steps={[
          "Submit each of the three forms below, one at a time.",
          "After each one, look at the test panel → Sent to CRM.",
          "In the CRM, open the script's Submissions and see how each one was recorded.",
        ]}
        expect={[
          "Newsletter: arrives with an empty form id. It needs its own mapping under 'no form id'.",
          "Search: is a search for 'roof repair cost' sent to the CRM as if it were a lead? It should be recorded as an error, not as a prospect.",
          "Login: the username is sent, the password is not.",
        ]}
      />

      <section className="card">
        <h2>Newsletter (form has no id)</h2>
        <form className="site-form inline" onSubmit={finish("news")}>
          <label>Email<input name="subscriber_email" type="email" required /></label>
          <button type="submit" className="btn">Subscribe</button>
        </form>
        <Done show={done.news}>Subscribed (not really).</Done>
      </section>

      <section className="card">
        <h2>Site search</h2>
        <form id="site-search" role="search" className="site-form inline" onSubmit={finish("search")}>
          <label>Search<input name="q" type="search" placeholder="roof repair cost" required /></label>
          <button type="submit" className="btn ghost">Search</button>
        </form>
        <Done show={done.search}>No results; this site has no search.</Done>
      </section>

      <section className="card">
        <h2>Customer login</h2>
        <form id="login-form" className="site-form" onSubmit={finish("login")}>
          <label>Username<input name="username" autoComplete="username" required /></label>
          <label>Password<input name="password" type="password" autoComplete="current-password" /></label>
          <button type="submit" className="btn ghost">Log in</button>
        </form>
        <Done show={done.login}>There is no login here. Use a made-up password only.</Done>
      </section>
    </>
  );
}
