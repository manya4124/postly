import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Feather, Lock, Mail } from 'lucide-react';
import { fetchLetters } from '../services/api';

export default function Dashboard() {
  const [letters, setLetters] = useState([]);

  useEffect(() => {
    fetchLetters().then(setLetters);
  }, []);

  const totalViews = letters.reduce((sum, l) => sum + (l.viewsCount || 0), 0);

  return (
    <section className="container page-section">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <span className="pill-tag">03 · The Mailbox</span>
          <h1 className="section-heading" style={{ marginTop: 8 }}>
            Your Correspondence
          </h1>
          <p className="section-sub" style={{ marginBottom: 0 }}>
            Track drafts, published letters, scheduled time capsules, and read counts.
          </p>
        </div>

        <Link to="/studio" className="btn btn-primary">
          <Feather size={15} />
          Compose New Letter
        </Link>
      </div>

      <div className="grid-3" style={{ marginBottom: 26 }}>
        <div className="surface-card" style={{ padding: 20 }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Letters in Mailbox</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 700 }}>
            {letters.length}
          </div>
        </div>
        <div className="surface-card" style={{ padding: 20 }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Total Opens</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 700 }}>
            {totalViews}
          </div>
        </div>
        <div className="surface-card" style={{ padding: 20 }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>POSTLY Passport Stamps</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 700 }}>
            {letters.filter((l) => l.status !== 'draft').length}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        {letters.map((letter) => (
          <div
            key={letter._id}
            className="surface-card"
            style={{
              padding: '18px 22px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 14,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Mail size={16} color="#9e3b33" />
                <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem' }}>
                  {letter.title}
                </strong>
                <span className="pill-tag" style={{ textTransform: 'capitalize' }}>
                  {letter.status}
                </span>
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: 4 }}>
                To: {letter.recipientName} · Aesthetic: {letter.designSettings?.aesthetic || 'vintage'} ·{' '}
                <Eye size={13} style={{ verticalAlign: '-2px' }} /> {letter.viewsCount || 0} opens
                {letter.status === 'scheduled' && (
                  <span>
                    {' '}
                    · <Lock size={12} style={{ verticalAlign: '-1px' }} /> Time Capsule
                  </span>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <Link to={`/letter/${letter.slug}`} className="btn btn-outline btn-sm">
                View as Recipient
              </Link>
              <Link
                to="/studio"
                state={{ templateDefaults: letter.designSettings }}
                className="btn btn-outline btn-sm"
              >
                Open in Studio
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
