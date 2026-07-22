import { categoryDefs } from "../data/initialData";

export default function NeedsScreen({ needs, selectedCategory, onSelectCategory, onNewNeed }) {
  return (
    <>
      <div className="screen-header">
        <span className="screen-title">My Needs</span>
        <button type="button" className="btn btn--pill-accent tap" onClick={onNewNeed}>
          + New Need
        </button>
      </div>
      <div className="section-label" style={{ padding: "0 20px 6px" }}>
        What do you need help with?
      </div>
      <div className="category-grid">
        {categoryDefs.map((cat) => {
          const active = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              className="category-tile tap-sm"
              style={{ borderColor: active ? cat.color : "var(--border)" }}
              onClick={() => onSelectCategory(cat.key)}
            >
              <div className="category-tile__bar" style={{ background: cat.color }} />
              <div className="category-tile__label">{cat.label}</div>
            </button>
          );
        })}
      </div>
      <div className="section-label">Recent Needs</div>
      <div className="list-row">
        {needs.map((n, i) => (
          <div className="need-card" key={i}>
            <div>
              <div className="need-card__title">{n.title}</div>
              <div className="need-card__meta">
                {n.when} · {n.place}
              </div>
            </div>
            <span className="need-card__price">{n.price}</span>
          </div>
        ))}
      </div>
    </>
  );
}
