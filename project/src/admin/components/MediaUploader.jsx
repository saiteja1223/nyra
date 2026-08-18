import { useEffect, useState } from 'react';
import { api, mediaUrl } from '../../../api.js';
import { useToast } from '../toast/ToastContext.jsx';
import Spinner from './Spinner.jsx';
import ConfirmModal from './ConfirmModal.jsx';
import '../components/buttons.css';
import './MediaUploader.css';

const MEDIA_TYPES = ['IMAGE', 'VIDEO', 'BROCHURE', 'EXCEL_SHEET'];

const TYPE_ICON = {
  IMAGE: null,
  VIDEO: '▶',
  BROCHURE: 'PDF',
  EXCEL_SHEET: 'XLS',
};

function MediaTile({ item, onDelete }) {
  const [confirm, setConfirm] = useState(false);
  const type = (item.type || '').toUpperCase();
  const url = mediaUrl(item.url || item.filePath || item.path);

  return (
    <div className="media-tile">
      <div className="media-tile__preview">
        {type === 'IMAGE' && url ? (
          <img src={url} alt="upload" loading="lazy" />
        ) : (
          <div className="media-tile__doc">
            <span className="media-tile__docicon">{TYPE_ICON[type] || 'FILE'}</span>
            <span className="media-tile__doctype">{type}</span>
          </div>
        )}
      </div>
      <button className="media-tile__del" onClick={() => setConfirm(true)} aria-label="Delete media">×</button>
      <ConfirmModal
        open={confirm}
        title="Delete this file?"
        message="This media file will be permanently removed."
        onConfirm={() => { onDelete(item); setConfirm(false); }}
        onCancel={() => setConfirm(false)}
      />
    </div>
  );
}

function UploadSlot({ onUploaded, disabled }) {
  const [file, setFile] = useState(null);
  const [type, setType] = useState('IMAGE');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const upload = () => {
    if (!file) return;
    setUploading(true);
    setError(null);
    onUploaded(file, type)
      .then(() => { setFile(null); setError(null); })
      .catch((e) => setError(e.message))
      .finally(() => setUploading(false));
  };

  return (
    <div className="upload-slot">
      <div className="upload-slot__row">
        <label className="upload-slot__picker">
          <input
            type="file"
            accept="image/*,video/*,application/pdf,.xls,.xlsx"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            disabled={disabled || uploading}
          />
          <span className="upload-slot__picker-label">
            {file ? file.name : 'Choose file…'}
          </span>
        </label>
        <select
          className="upload-slot__type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          disabled={disabled || uploading}
        >
          {MEDIA_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <button
          className="btn btn--primary btn--sm upload-slot__upload-btn"
          onClick={upload}
          disabled={disabled || uploading || !file}
        >
          {uploading ? <Spinner size={16} /> : 'Upload'}
        </button>
      </div>
      {error && (
        <div className="upload-slot__error">
          <span>{error}</span>
          <button className="btn btn--ghost btn--sm" onClick={upload}>Retry</button>
        </div>
      )}
    </div>
  );
}

export default function MediaUploader({ projectId }) {
  const toast = useToast();
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [slots, setSlots] = useState([0]);

  const load = () => {
    if (!projectId) return;
    setLoading(true);
    setError(null);
    api.listMedia(projectId)
      .then((data) => { setMedia(Array.isArray(data) ? data : data?.content ?? []); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [projectId]);

  const handleUpload = (file, type) => {
    return api.uploadMedia(projectId, file, type)
      .then((item) => {
        setMedia((m) => [...m, item]);
        setSlots((s) => [...s, s.length]);
        toast.success('File uploaded');
        return item;
      });
  };

  const handleDelete = (item) => {
    const id = item.id ?? item.mediaId;
    api.deleteMedia(id)
      .then(() => { setMedia((m) => m.filter((x) => (x.id ?? x.mediaId) !== id)); toast.success('File removed'); })
      .catch((e) => toast.error(e.message));
  };

  const grouped = MEDIA_TYPES.reduce((acc, t) => {
    acc[t] = media.filter((m) => (m.type || '').toUpperCase() === t);
    return acc;
  }, {});

  return (
    <div className="media-uploader">
      <h3 className="media-uploader__title">Media Upload</h3>
      <p className="media-uploader__hint">Upload photos, videos, brochures, or excel sheets one at a time.</p>

      {loading && <div className="media-uploader__loading"><Spinner label="Loading media…" /></div>}
      {error && (
        <div className="upload-slot__error upload-slot__error--banner">
          <span>{error}</span>
          <button className="btn btn--ghost btn--sm" onClick={load}>Retry</button>
        </div>
      )}

      <div className="media-uploader__slots">
        {/* {slots.map((s) => (
          <UploadSlot key={s} onUploaded={handleUpload} disabled={loading} />
        ))} */}
        {<UploadSlot  onUploaded={handleUpload} disabled={loading} />}
      </div>

      {media.length > 0 && (
        <div className="media-gallery">
          {MEDIA_TYPES.map((t) => grouped[t]?.length > 0 && (
            <div key={t} className="media-gallery__group">
              <h4 className="media-gallery__heading">
                {t === 'IMAGE' ? 'Photos' : t === 'VIDEO' ? 'Videos' : t === 'BROCHURE' ? 'Brochures' : 'Excel Sheets'}
              </h4>
              <div className="media-gallery__grid">
                {grouped[t].map((item) => (
                  <MediaTile key={item.id ?? item.mediaId} item={item} onDelete={handleDelete} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
