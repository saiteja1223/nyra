import './StatusBadge.css';

const MAP = {
  DRAFT: { cls: 'draft', label: 'Draft' },
  ACTIVE: { cls: 'active', label: 'Active' },
  SOLD_OUT: { cls: 'sold-out', label: 'Sold Out' },
  INACTIVE: { cls: 'inactive', label: 'Inactive' },
};

export default function StatusBadge({ status }) {
  const cfg = MAP[status] || { cls: 'draft', label: status || 'Unknown' };
  return <span className={`status-badge status-badge--${cfg.cls}`}>{cfg.label}</span>;
}
