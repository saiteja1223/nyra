import { useState } from 'react';
import './TagInput.css';

export default function TagInput({ values = [], onChange, placeholder = 'Type a place and press Enter' }) {
  const [draft, setDraft] = useState('');

  const add = () => {
    const v = draft.trim();
    if (!v) return;
    if (values.includes(v)) { setDraft(''); return; }
    onChange([...values, v]);
    setDraft('');
  };

  const remove = (idx) => onChange(values.filter((_, i) => i !== idx));

  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
    if (e.key === 'Backspace' && !draft && values.length) remove(values.length - 1);
  };

  return (
    <div className="tag-input">
      <div className="tag-input__chips">
        {values.map((v, i) => (
          <span key={i} className="tag-input__chip">
            {v}
            <button type="button" className="tag-input__remove" onClick={() => remove(i)} aria-label={`Remove ${v}`}>×</button>
          </span>
        ))}
      </div>
      <div className="tag-input__row">
        <input
          type="text"
          className="tag-input__field"
          value={draft}
          placeholder={placeholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKey}
        />
        <button type="button" className="btn btn--ghost btn--sm" onClick={add}>+ Add</button>
      </div>
    </div>
  );
}
