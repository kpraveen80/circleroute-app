import { destinations, matches } from "../data/initialData";

export default function DiscoverScreen({ query, onQueryChange, demoActive, onPlayDemo }) {
  const q = query.trim().toLowerCase();
  const filteredDestinations = q
    ? destinations.filter((d) => d.toLowerCase().includes(q))
    : destinations;

  return (
    <>
      <div className="screen-header" style={{ paddingBottom: 4 }}>
        <span className="screen-title">Discover</span>
      </div>
      <div className="screen-subtitle">
        Search by intent, not a public feed — no broadcast spam.
      </div>

      {!demoActive && (
        <div className="demo-promo">
          <span className="demo-promo__text">
            New here? Watch a 30-second walkthrough: Meera needs a delivery.
          </span>
          <button type="button" className="demo-promo__btn tap" onClick={onPlayDemo}>
            ▶ Watch Demo
          </button>
        </div>
      )}

      <div className="search-wrap">
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Try “Dwarka 10 AM” or “CyberHub 2 PM”"
          className="search-input"
        />
      </div>

      <div className="section-label" style={{ paddingTop: 0 }}>
        Popular Destinations
      </div>
      <div className="chip-row">
        {filteredDestinations.length ? (
          filteredDestinations.map((d) => (
            <span className="chip" key={d}>
              {d}
            </span>
          ))
        ) : (
          <span className="empty-hint">No matches — try another search.</span>
        )}
      </div>

      <div className="section-label">Find People Going Your Way</div>
      <div className="list-row">
        {matches.map((m, i) => (
          <div className="match-card" key={i}>
            <div>
              <div className="match-card__title">{m.route}</div>
              <div className="match-card__meta">{m.when}</div>
            </div>
            <span className="match-card__count">{m.count}</span>
          </div>
        ))}
      </div>
    </>
  );
}
