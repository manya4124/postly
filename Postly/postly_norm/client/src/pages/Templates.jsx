import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { fetchTemplates } from '../services/api';

export default function Templates() {
  const [templates, setTemplates] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTemplates().then(setTemplates);
  }, []);

  return (
    <section className="container page-section">
      <span className="pill-tag">Starter Aesthetics</span>
      <h1 className="section-heading" style={{ marginTop: 8 }}>
        Letter Templates
      </h1>
      <p className="section-sub">
        Templates are starting points — customize every paper, seal, font, and animation in the
        Studio.
      </p>

      <div className="grid-2">
        {templates.map((tpl) => (
          <div
            key={tpl.slug}
            className="surface-card"
            style={{
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <div
                style={{
                  height: 8,
                  width: 56,
                  borderRadius: 999,
                  background: tpl.previewAccent,
                  marginBottom: 14,
                }}
              />
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {tpl.theme}
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', margin: '4px 0 8px' }}>{tpl.name}</h2>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>{tpl.description}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Paper: {tpl.defaults.paperStyle} · Font: {tpl.defaults.typography}
              </span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => navigate('/studio', { state: { templateDefaults: tpl.defaults } })}
              >
                <Sparkles size={14} />
                Use in Studio
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
