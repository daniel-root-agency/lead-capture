// The box at the top of every test page: what this page tests, how, and what
// should arrive in the CRM.
export default function TestCard({ title, what, steps, expect, needs }) {
  return (
    <section className="test-card">
      <p className="eyebrow">Test page</p>
      <h1>{title}</h1>
      <p>{what}</p>
      {needs && <p className="needs"><strong>Switches needed:</strong> {needs}</p>}
      <div className="test-cols">
        <div>
          <h3>Steps</h3>
          <ol>{steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
        </div>
        <div>
          <h3>Check in the CRM</h3>
          <ul>{expect.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
