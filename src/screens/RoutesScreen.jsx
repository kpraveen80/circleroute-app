export default function RoutesScreen({ routes, onAddRoute }) {
  return (
    <>
      <div className="screen-header">
        <span className="screen-title">My Routes</span>
        <button type="button" className="btn btn--pill-accent tap" onClick={onAddRoute}>
          + Add Route
        </button>
      </div>
      <div className="route-list">
        {routes.map((r, i) => (
          <div className="route-card" key={i}>
            <div className="route-card__banner" />
            <div className="route-card__body">
              <div className="route-card__title">
                {r.from} → {r.to}
              </div>
              <div className="route-card__meta">
                {r.days} · {r.time}
              </div>
              <span className="route-card__tag">{r.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
