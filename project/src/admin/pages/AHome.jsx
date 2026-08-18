import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, mediaUrl } from '../../../api.js';
import { useToast } from '../toast/ToastContext.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import { CardSkeleton } from '../components/Skeleton.jsx';
import Navbar from '../components/Navbar.jsx'
import '../components/buttons.css';
import './Home.css';
import '../../admin/admin.css';


const STATUSES = ['ALL', 'DRAFT', 'ACTIVE', 'SOLD_OUT', 'INACTIVE'];

export default function AHome() {
  const toast = useToast();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = () => {
    setLoading(true);
    setError(null);
    api.listProjects(0, 100)
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.content ?? [];
        setProjects(list);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); 
    
  }, []);

  const confirmDelete = () => {
    if (!deleteTarget) return;
    api.deleteProject(deleteTarget.id)
      .then(() => { toast.success('Project deleted'); setProjects((p) => p.filter((x) => x.id !== deleteTarget.id)); })
      .catch((e) => toast.error(e.message))
      .finally(() => setDeleteTarget(null));
  };

  const filtered = projects.filter((p) => {
    console.log(projects)
    // const filtered = DUMMY_PROJECTS.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesQ = !q || (p.name || '').toLowerCase().includes(q) || (p.location || '').toLowerCase().includes(q);
    const matchesS = statusFilter === 'ALL' || p.status === statusFilter;
    return matchesQ && matchesS;
  });

  const firstImage = (p) => {
    const media = p.media || p.mediaList || [];
    const img = media.find((m) => (m.type || '').toUpperCase() === 'IMAGE');
    return img ? mediaUrl(img.url || img.filePath || img.path) : '';
  };

  return (
    <div className="hame_main">
       <Navbar></Navbar>
    <div className="home">
   
      <div className="home__header">
        <div>
          <h1 className="home__title">Projects</h1>
          <p className="home__subtitle">{projects.length} total · manage your real estate listings</p>
        </div>
        <Link to="/projects/new" className="btn btn--primary home__add">+ Add New Project</Link>
      </div>

      <div className="home__filters">
        <input
          className="home__search"
          type="text"
          placeholder="Search by name or location…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className="home__status-filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          {STATUSES.map((s) => <option key={s} value={s}>{s === 'ALL' ? 'All statuses' : s}</option>)}
        </select>
      </div>

      {error && <ErrorBanner message={error} onRetry={load} />}

      {loading ? (
        <div className="home__grid">
          {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="home__empty">
          <p>No projects found.</p>
          <Link to="/projects/new" className="btn btn--primary">Create your first project</Link>
        </div>
      ) : (
        <div className="home__grid">
          {filtered.map((p) => (
            <div key={p.id} className="project-card">
              <div className="project-card__thumb">
                {firstImage(p)
                  ? <img src={firstImage(p)} alt={p.name} loading="lazy" />
                  : <span className="project-card__placeholder">No image</span>}
                <span className="project-card__badge"><StatusBadge status={p.status} /></span>
              </div>
              <div className="project-card__body">
                <h3 className="project-card__name">{p.name}</h3>
                <p className="project-card__location">{p.location || '—'}</p>
                <div className="project-card__meta">
                  <span className="project-card__cost">₹{(p.cost ?? 0).toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div className="project-card__actions">
                <Link to={`/projects/${p.id}`} className="btn btn--ghost btn--sm">View</Link>
                <Link to={`/projects/${p.id}/edit`} className="btn btn--ghost btn--sm">Edit</Link>
                <button className="btn btn--danger-ghost btn--sm" onClick={() => setDeleteTarget(p)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete project?"
        message={`This will permanently delete "${deleteTarget?.name}" and all its media. This cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
    </div>
  );
}
