import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api, mediaUrl } from '../../../api.js';
import StatusBadge from '../components/StatusBadge.jsx';
import Spinner from '../components/Spinner.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import '../components/buttons.css';
import './ProjectDetail.css';
import Navbar from '../components/Navbar.jsx'
const MEDIA_TYPES = ['IMAGE', 'VIDEO', 'BROCHURE', 'EXCEL_SHEET'];

function InfoRow({ label, value }) {
  return (
    <div className="detail-info__row">
      <span className="detail-info__label">{label}</span>
      <span className="detail-info__value">{value ?? '—'}</span>
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  const load = () => {
    setLoading(true);
    setError(null);
    api.getProject(id)
      .then((p) => setProject(p))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [id]);

  if (loading) {
    return (
      <div className="project-detail">
        <div className="project-detail__loading"><Spinner label="Loading project…" /></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="project-detail">
        <ErrorBanner message={error} onRetry={load} />
      </div>
    );
  }

  if (!project) return null;

  const media = project.media || project.mediaList || [];
  const grouped = MEDIA_TYPES.reduce((acc, t) => {
    acc[t] = media.filter((m) => (m.type || '').toUpperCase() === t);
    return acc;
  }, {});

  const fmt = (v) => (v === null || v === undefined || v === '' ? '—' : String(v));
  const fmtNum = (v) => (v === null || v === undefined || v === '' ? '—' : Number(v).toLocaleString('en-IN'));
  const fmtDate = (v) => (v ? new Date(v).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : '—');

  return (
    <div className="project_details_main">
      <Navbar></Navbar>
    <div className="project-detail">
      
      <div className="project-detail__header">
        <div>
          <Link to="/" className="project-detail__back">← Back to projects</Link>
          <div className="project-detail__title-row">
            <h1 className="project-detail__title">{project.name}</h1>
            <StatusBadge status={project.status} />
          </div>
          {project.location && <p className="project-detail__location">{project.location}</p>}
        </div>
        <div className="project-detail__actions">
          <Link to={`/projects/${id}/edit`} className="btn btn--primary">Edit</Link>
        </div>
      </div>

      {grouped.IMAGE?.length > 0 && (
        <div className="detail-gallery detail-gallery--images">
          <h3 className="detail-gallery__heading">Photos</h3>
          <div className="detail-gallery__grid">
            {grouped.IMAGE.map((m) => {
              const url = mediaUrl(m.url || m.filePath || m.path);
              return (
                <button key={m.id ?? m.mediaId} className="detail-gallery__thumb" onClick={() => setLightbox(url)}>
                  <img src={url} alt="project" loading="lazy" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      <section className="detail-card">
        <h3 className="detail-card__title">Overview</h3>
        <div className="detail-info">
          <InfoRow label="Cost" value={project.cost != null ? `₹${fmtNum(project.cost)}` : '—'} />
          <InfoRow label="Area (sft)" value={fmtNum(project.areaSft)} />
          <InfoRow label="Area (sq. yards)" value={fmtNum(project.areaSqYards)} />
          <InfoRow label="Project Size" value={fmt(project.projectSize)} />
          <InfoRow label="Units" value={fmtNum(project.units)} />
          <InfoRow label="Plot Type" value={project.plotType ? project.plotType.replace(/_/g, ' ') : '—'} />
          <InfoRow label="BHK Types" value={project.bhkTypes?.length ? project.bhkTypes.map((b) => b.replace('_', ' ')).join(', ') : '—'} />
          <InfoRow label="Status" value={project.status} />
          <InfoRow label="Is Land Property" value={project.isLandProperty ? 'Yes' : 'No'} />
          <InfoRow label="Clubhouse Area (sft)" value={fmtNum(project.clubhouseAreaSft)} />
        </div>
      </section>

      <section className="detail-card">
        <h3 className="detail-card__title">Dates</h3>
        <div className="detail-info">
          <InfoRow label="Launch Date" value={fmtDate(project.launchDate)} />
          <InfoRow label="Estimated Delivery" value={fmtDate(project.estimatedDeliveryDate)} />
        </div>
      </section>

      <section className="detail-card">
        <h3 className="detail-card__title">Contact & Links</h3>
        <div className="detail-info">
          <InfoRow label="Contact Person" value={fmt(project.contactPersonName)} />
          <InfoRow label="Landlord Contact" value={fmt(project.landlordContactDetails)} />
          <InfoRow label="RERA ID" value={fmt(project.reraId)} />
          <InfoRow label="Google Maps" value={project.googleMapsLink ? <a href={project.googleMapsLink} target="_blank" rel="noreferrer">View on Maps</a> : '—'} />
          <InfoRow label="Facebook" value={project.facebookLink ? <a href={project.facebookLink} target="_blank" rel="noreferrer">Open</a> : '—'} />
          <InfoRow label="Instagram" value={project.instagramLink ? <a href={project.instagramLink} target="_blank" rel="noreferrer">Open</a> : '—'} />
          <InfoRow label="YouTube" value={project.youtubeLink ? <a href={project.youtubeLink} target="_blank" rel="noreferrer">Open</a> : '—'} />
        </div>
      </section>

      {project.nearestAreas?.length > 0 && (
        <section className="detail-card">
          <h3 className="detail-card__title">Nearest Areas</h3>
          <div className="detail-tags">
            {project.nearestAreas.map((a, i) => <span key={i} className="detail-tags__tag">{a}</span>)}
          </div>
        </section>
      )}

      {project.description && (
        <section className="detail-card">
          <h3 className="detail-card__title">Description</h3>
          <p className="detail-card__desc">{project.description}</p>
        </section>
      )}

      {grouped.VIDEO?.length > 0 && (
        <div className="detail-gallery">
          <h3 className="detail-gallery__heading">Videos</h3>
          <div className="detail-gallery__videos">
            {grouped.VIDEO.map((m) => {
              const url = mediaUrl(m.url || m.filePath || m.path);
              return <video key={m.id ?? m.mediaId} src={url} controls className="detail-gallery__video" />;
            })}
          </div>
        </div>
      )}

      {(grouped.BROCHURE?.length > 0 || grouped.EXCEL_SHEET?.length > 0) && (
        <section className="detail-card">
          <h3 className="detail-card__title">Documents</h3>
          <div className="detail-docs">
            {grouped.BROCHURE.map((m) => {
              const url = mediaUrl(m.url || m.filePath || m.path);
              return <a key={m.id ?? m.mediaId} href={url} target="_blank" rel="noreferrer" className="detail-docs__link">PDF — Brochure</a>;
            })}
            {grouped.EXCEL_SHEET.map((m) => {
              const url = mediaUrl(m.url || m.filePath || m.path);
              return <a key={m.id ?? m.mediaId} href={url} target="_blank" rel="noreferrer" className="detail-docs__link">XLS — Excel Sheet</a>;
            })}
          </div>
        </section>
      )}

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="full size" className="lightbox__img" />
          <button className="lightbox__close" onClick={() => setLightbox(null)} aria-label="Close">×</button>
        </div>
      )}
    </div>
    </div>
  );
}
