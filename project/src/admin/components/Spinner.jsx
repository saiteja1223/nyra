import './Spinner.css';

export default function Spinner({ size = 20, label }) {
  return (
    <span className="spinner-wrap">
      <span className="spinner" style={{ width: size, height: size }} role="status" aria-label="Loading" />
      {label && <span className="spinner-wrap__label">{label}</span>}
    </span>
  );
}
