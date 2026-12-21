// The "your form was sent" message used by the site's own test forms.
// These forms send nothing anywhere themselves; only the lead script does.
export default function Sent({ show, onReset, children }) {
  if (!show) return null;
  return (
    <div className="notice ok" role="status">
      {children || "Sent. (This site did nothing with it. Check the test panel for what the lead script sent.)"}
      {onReset && (
        <button type="button" onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}
