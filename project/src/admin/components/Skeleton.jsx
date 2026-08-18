import './Skeleton.css';

export function CardSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton--thumb" />
      <div className="skeleton skeleton--line w70" />
      <div className="skeleton skeleton--line w40" />
      <div className="skeleton skeleton--line w50" />
      <div className="skeleton-card__actions">
        <div className="skeleton skeleton--btn" />
        <div className="skeleton skeleton--btn" />
        <div className="skeleton skeleton--btn" />
      </div>
    </div>
  );
}

export function PageSkeleton({ lines = 6 }) {
  return (
    <div className="skeleton-page">
      <div className="skeleton skeleton--title" />
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={`skeleton skeleton--line w${50 + ((i * 7) % 40)}`} />
      ))}
    </div>
  );
}
