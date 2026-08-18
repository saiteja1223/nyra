import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { api } from '../../../api.js';
import { useToast } from '../toast/ToastContext.jsx';
import TagInput from '../components/TagInput.jsx';
import MediaUploader from '../components/MediaUploader.jsx';
import Spinner from '../components/Spinner.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';
import '../components/buttons.css';
import Navbar from '../components/Navbar.jsx'
import './ProjectForm.css';

const PLOT_TYPES = ['TRIPLEX_VILLA', 'G_PLUS_1', 'GATED_COMMUNITY', 'STANDALONE_APARTMENT'];
const BHK_TYPES = ['ONE_BHK', 'TWO_BHK', 'THREE_BHK', 'FOUR_BHK'];
const STATUSES = ['DRAFT', 'ACTIVE', 'SOLD_OUT', 'INACTIVE'];
const CONDITIONS = ['IS PRICE','IS LOCATION','IS OWNERCONTACT' ]

const EMPTY = {
  name: '',
  areaSft: '',
  areaSqYards: '',
  cost: '',
  estimatedDeliveryDate: '',
  location: '',
  googleMapsLink: '',
  contactPersonName: '',
  landlordContactDetails: '',
  reraId: '',
  projectSize: '',
  units: '',
  plotType: 'TRIPLEX_VILLA',
  bhkTypes: [],
  nearestAreas: [],
  facebookLink: '',
  instagramLink: '',
  youtubeLink: '',
  isLandProperty: false,
  clubhouseAreaSft: '',
  description: '',
  status: 'DRAFT',
};

function toForm(p) {
  return {
    ...EMPTY,
    ...p,
    areaSft: p.areaSft ?? '',
    areaSqYards: p.areaSqYards ?? '',
    cost: p.cost ?? '',
    units: p.units ?? '',
    clubhouseAreaSft: p.clubhouseAreaSft ?? '',
    bhkTypes: p.bhkTypes || [],
    nearestAreas: p.nearestAreas || [],
    isLandProperty: !!p.isLandProperty,
  };
}

export default function ProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const isEdit = !!id;

  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [projectId, setProjectId] = useState(id || null);
  // const [projectId, setProjectId] = useState(1);

  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    setLoadError(null);
    api.getProject(id)
      .then((p) => { setForm(toForm(p)); setProjectId(p.id); })
      .catch((e) => setLoadError(e.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const toggleBhk = (val) => {
    const has = form.bhkTypes.includes(val);
    setField('bhkTypes', has ? form.bhkTypes.filter((b) => b !== val) : [...form.bhkTypes, val]);
  };

  const validate = () => {
    const e = {};
    if (!form.name?.trim()) e.name = 'Name is required';
    if (form.cost === '' || form.cost === null || isNaN(Number(form.cost))) e.cost = 'Cost is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const buildPayload = () => {
    const num = (v) => (v === '' || v === null || v === undefined ? null : Number(v));
    console.log(form)
    return {
      ...form,
      name: form.name.trim(),
      areaSft: num(form.areaSft),
      areaSqYards: num(form.areaSqYards),
      cost: num(form.cost),
      units: num(form.units),
      clubhouseAreaSft: num(form.clubhouseAreaSft),
    };
  };

  const submitDetails = (revealMediaAfter) => {
    if (!validate()) {
      toast.error('Please fix the highlighted fields.');
      return;
    }
    setSaving(true);
    const payload = buildPayload();

    const req = isEdit
      ? api.updateProject(projectId, payload)
      : api.createProject(payload);

    req
      .then((saved) => {
        const newId = saved?.id ?? projectId;
        setForm(toForm(saved || payload));
        if (!isEdit) { setProjectId(newId); }
        toast.success(isEdit ? 'Project updated' : 'Project created');
        if (revealMediaAfter && !isEdit) {
          navigate(`/projects/${newId}/edit`, { replace: true });
        }
      })
    
      .catch((e) => toast.error(e.message))
      .finally(() => setSaving(false));
      
  };
  if (loading) {
    return (
      <div className="project-form">
        <div className="project-form__loading"><Spinner label="Loading project…" /></div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="project-form">
        <ErrorBanner message={loadError} onRetry={() => window.location.reload()} />
      </div>
    );
  }

  return (
    <div className="project_form_main">
      <Navbar></Navbar>
    <div className="project-form">
      
      <div className="project-form__header">
        <div>
          <h1 className="project-form__title">{isEdit ? 'Edit Project' : 'New Project'}</h1>
          <Link to="/" className="project-form__back">← Back to projects</Link>
        </div>
      </div>

      {/* SECTION A */}
      <section className="form-section">
        <div className="form-section__head">
          <h2 className="form-section__title">Project Details</h2>
          <p className="form-section__desc">Basic information about the listing.</p>
        </div>

        <div className="form-grid">
          <Field label="Name" required error={errors.name}>
            <input type="text" value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="e.g. Sunrise Villas" />
          </Field>

          <Field label="Cost (₹)" required error={errors.cost}>
            <input type="number" value={form.cost} onChange={(e) => setField('cost', e.target.value)} placeholder="e.g. 50000000" />
          </Field>

          <Field label="Area (sft)">
            <input type="number" value={form.areaSft} onChange={(e) => setField('areaSft', e.target.value)} />
          </Field>

          <Field label="Area (sq. yards)">
            <input type="number" value={form.areaSqYards} onChange={(e) => setField('areaSqYards', e.target.value)} />
          </Field>

          <Field label="Estimated Delivery Date">
            <input type="date" value={form.estimatedDeliveryDate || ''} onChange={(e) => setField('estimatedDeliveryDate', e.target.value)} />
          </Field>

          <Field label="Launch Date">
            <input type="date" value={form.launchDate || ''} onChange={(e) => setField('launchDate', e.target.value)} />
          </Field>

          <Field label="Location">
            <input type="text" value={form.location} onChange={(e) => setField('location', e.target.value)} placeholder="City, area" />
          </Field>

          <Field label="Google Maps Link">
            <input type="url" value={form.googleMapsLink} onChange={(e) => setField('googleMapsLink', e.target.value)} placeholder="https://maps…" />
          </Field>

          <Field label="Contact Person">
            <input type="text" value={form.contactPersonName} onChange={(e) => setField('contactPersonName', e.target.value)} />
          </Field>

          <Field label="Landlord Contact Details">
            <input type="text" value={form.landlordContactDetails} onChange={(e) => setField('landlordContactDetails', e.target.value)} />
          </Field>

          <Field label="RERA ID">
            <input type="text" value={form.reraId} onChange={(e) => setField('reraId', e.target.value)} />
          </Field>

          <Field label="Project Size">
            <input type="text" value={form.projectSize} onChange={(e) => setField('projectSize', e.target.value)} placeholder="e.g. 5 Acres" />
          </Field>

          <Field label="Units">
            <input type="number" value={form.units} onChange={(e) => setField('units', e.target.value)} />
          </Field>

          <Field label="Clubhouse Area (sft)">
            <input type="number" value={form.clubhouseAreaSft} onChange={(e) => setField('clubhouseAreaSft', e.target.value)} />
          </Field>

          <Field label="Plot Type">
            <select value={form.plotType} onChange={(e) => setField('plotType', e.target.value)}>
              {PLOT_TYPES.map((t) => <option key={t} value={t}>{t.replace(/_/g, ' ')}</option>)}
            </select>
          </Field>

          <Field label="Status">
            <select value={form.status} onChange={(e) => setField('status', e.target.value)}>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>

          <Field label="Is Land Property?">
            <div className="radio-toggle">
              <label>
                <input type="radio" name="isLand" checked={form.isLandProperty} onChange={() => setField('isLandProperty', true)} />
                <span>Yes</span>
              </label>
              <label>
                <input type="radio" name="isLand" checked={!form.isLandProperty} onChange={() => setField('isLandProperty', false)} />
                <span>No</span>
              </label>
            </div>
          </Field>

          <div className="form-grid__full">
            <Field label="BHK Types">
              <div className="checkbox-group">
                {BHK_TYPES.map((b) => (
                  <label key={b} className={`checkbox-chip ${form.bhkTypes.includes(b) ? 'checked' : ''}`}>
                    <input type="checkbox" checked={form.bhkTypes.includes(b)} onChange={() => toggleBhk(b)} />
                    {b.replace('_', ' ')}
                  </label>
                ))}
              </div>
            </Field>
          </div>
          <div className="form-grid__full">
            <Field label="Hide Properties">
              <div className="checkbox-group">
                {CONDITIONS.map((b) => (
                  <label key={b} className={`checkbox-chip ${form.bhkTypes.includes(b) ? 'checked' : ''}`}>
                    <input type="checkbox" checked={form.bhkTypes.includes(b)} onChange={() => toggleBhk(b)} />
                    {b.replace('_', ' ')}
                  </label>
                ))}
              </div>
            </Field>
          </div>

          <div className="form-grid__full">
            <Field label="Nearest Areas">
              <TagInput values={form.nearestAreas} onChange={(v) => setField('nearestAreas', v)} />
            </Field>
          </div>

          <Field label="Facebook Link">
            <input type="url" value={form.facebookLink} onChange={(e) => setField('facebookLink', e.target.value)} />
          </Field>
          <Field label="Instagram Link">
            <input type="url" value={form.instagramLink} onChange={(e) => setField('instagramLink', e.target.value)} />
          </Field>
          <Field label="YouTube Link">
            <input type="url" value={form.youtubeLink} onChange={(e) => setField('youtubeLink', e.target.value)} />
          </Field>

          <div className="form-grid__full">
            <Field label="Description">
              <textarea rows={4} value={form.description} onChange={(e) => setField('description', e.target.value)} />
            </Field>
          </div>
         
        </div>

        <div className="form-section__actions">
          {isEdit ? (
            <>
              <button className="btn btn--primary" disabled={saving} onClick={() => submitDetails(false)}>
                {saving ? <Spinner size={16} /> : 'Save Changes'}
              </button>
              <Link to={`/projects/${projectId}`} className="btn btn--ghost">View</Link>
            </>
          ) : (
            <button className="btn btn--primary" disabled={saving} onClick={() => submitDetails(true)}>
              {saving ? <Spinner size={16} /> : 'Save Details & Continue to Media'}
            </button>
          )}
        </div>
      </section>

      {/* SECTION B */}
      {projectId ? (
        <section className="form-section form-section--media">
          <MediaUploader projectId={projectId} />
        </section>
      ) : (
        <section className="form-section form-section--locked">
          <div className="media-locked">
            <h3 className="media-locked__title">Media Upload</h3>
            <p className="media-locked__msg">Save the project details first to unlock media upload.</p>
          </div>
        </section>
      )}
    </div>
    </div>
  );
}

function Field({ label, required, error, children }) {
  return (
    <div className="field">
      <label className="field__label">
        {label}{required && <span className="field__req"> *</span>}
      </label>
      {children}
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}
