export default function Sheet({ sheet, field1, field2, onField1, onField2, onClose, onSave }) {
  if (!sheet) return null;

  const title = sheet === "route" ? "Add Route" : "New Need";
  const field1Placeholder = sheet === "route" ? "From" : "What do you need?";
  const field2Placeholder =
    sheet === "route" ? "To" : "Location (visible to trusted circle only)";

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet__title">{title}</div>
        <input
          value={field1}
          onChange={(e) => onField1(e.target.value)}
          placeholder={field1Placeholder}
          className="sheet__input"
          autoFocus
        />
        <input
          value={field2}
          onChange={(e) => onField2(e.target.value)}
          placeholder={field2Placeholder}
          className="sheet__input"
        />
        <div className="sheet__actions">
          <button type="button" className="btn btn--ghost tap-sm" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn--primary tap-sm" onClick={onSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
