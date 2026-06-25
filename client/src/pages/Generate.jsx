import { useState } from 'react';
import api from '../services/api';

export default function Generate() {
  const [type, setType] = useState('url');
  const [label, setLabel] = useState('');
  const [content, setContent] = useState('');
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const getContent = () => {
    return content;
  };

  const canGenerate = () => {
    return content.trim() !== '';
  };

  const handleGenerate = async () => {
    if (!canGenerate()) return;
    setSaving(true);
    setSaved(false);
    try {
      const res = await api.post('/qrcodes', {
        type,
        content: getContent(),
        label,
      });
      setPreview(res.data);
      setSaved(true);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = () => {
    if (!preview) return;
    const link = document.createElement('a');
    link.href = preview.qrDataUrl;
    link.download = `${label || 'qrcode'}.png`;
    link.click();
  };

  const reset = () => {
    setContent('');
    setLabel('');
    setPreview(null);
    setSaved(false);
  };

  return (
    <div className="page">
      <div className="generate-layout">
        <div className="generate-form">
          <div className="type-tabs">
            {['url', 'text'].map((t) => (
              <button
                key={t}
                className={`type-tab ${type === t ? 'active' : ''}`}
                onClick={() => { setType(t); setPreview(null); setSaved(false); }}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="form-group">
            <label>Label</label>
            <input
              type="text"
              placeholder="Name"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
          </div>

          {type === 'url' && (
            <div className="form-group">
              <label>URL</label>
              <input
                type="url"
                placeholder="https://"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          )}

          {type === 'text' && (
            <div className="form-group">
              <label>Text</label>
              <textarea
                rows={4}
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          )}

          <button
            className="btn btn-primary"
            onClick={handleGenerate}
            disabled={!canGenerate() || saving}
          >
            {saving ? '...' : saved ? 'New' : 'Generate'}
          </button>

          {saved && (
            <button
              className="btn btn-secondary"
              onClick={reset}
              style={{ marginTop: '0.5rem', width: '100%' }}
            >
              Clear
            </button>
          )}
        </div>

        <div className="generate-preview">
          {preview ? (
            <>
              <img src={preview.qrDataUrl} alt="QR" />
              <div className="preview-actions">
                <button className="btn btn-secondary btn-sm" onClick={handleDownload}>
                  Download
                </button>
              </div>
            </>
          ) : (
            <div className="placeholder">Preview</div>
          )}
        </div>
      </div>
    </div>
  );
}
