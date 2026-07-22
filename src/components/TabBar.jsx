import { tabDefs } from "../data/initialData";

export default function TabBar({ activeTab, onSelect }) {
  return (
    <nav className="tab-bar" aria-label="Main navigation">
      {tabDefs.map((t) => {
        const active = activeTab === t.key;
        return (
          <button
            key={t.key}
            type="button"
            className="tab-bar__item tap"
            aria-current={active ? "page" : undefined}
            onClick={() => onSelect(t.key)}
          >
            <span
              className="tab-bar__dot"
              style={{ background: active ? "var(--green)" : "var(--border)" }}
            />
            <span
              className="tab-bar__label"
              style={{ color: active ? "var(--navy)" : "var(--text-faint)" }}
            >
              {t.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
