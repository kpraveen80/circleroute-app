import { profile, stats, reviews } from "../data/initialData";

export default function ProfileScreen({ showVerifiedInfo, onToggleVerifiedInfo, userName }) {
  return (
    <>
      <div className="screen-header screen-header--center">
        <span className="screen-title screen-title--sm">Trust Profile</span>
      </div>
      <div className="profile-header">
        <div className="profile-avatar" />
        <button type="button" className="verified-badge" onClick={onToggleVerifiedInfo}>
          <span className="verified-badge__dot" />
          Verified Resident
        </button>
        {showVerifiedInfo && (
          <div className="verified-info">
            Identity confirmed against community records — not just a self-reported claim.
          </div>
        )}
        <div className="profile-name">{userName || profile.name}</div>
        <div className="profile-location">{profile.location}</div>
      </div>

      <div className="stats-row">
        {stats.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-card__value">{s.value}</div>
            <div className="stat-card__label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="section-label">What Others Say</div>
      <div className="list-row">
        {reviews.map((rv, i) => (
          <div className="review-card" key={i}>
            <div className="review-card__avatar" />
            <div>
              <div className="review-card__quote">"{rv.quote}"</div>
              <div className="review-card__name">— {rv.name}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
