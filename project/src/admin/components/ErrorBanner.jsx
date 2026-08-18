import './ErrorBanner.css';

export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className="error-banner" role="alert">
      <div className="error-banner__body">
        <span className="error-banner__icon">!</span>
        <span className="error-banner__msg">{message || 'Something went wrong.'}</span>
      </div>
      {onRetry && (
        <button className="error-banner__retry" onClick={onRetry}>Retry</button>
      )}
    </div>
  );
}
