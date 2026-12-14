import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MailOpen, Palette, Sparkles } from 'lucide-react';
import Envelope from '../components/Envelope';

export default function Home() {
  const [heroOpen, setHeroOpen] = useState(false);

  return (
    <div>
      <section className="container hero">
        <div>
          <span className="pill-tag">
            <Sparkles size={13} />
            Digital Letter Studio
          </span>
          <h1 className="hero-title">
            A little more personal than a message.
          </h1>
          <p className="hero-subtitle">
            Create a letter. Design the experience. Seal it in wax, send someone a link, and let
            them unwrap it like a keepsake gift.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/studio" className="btn btn-primary">
              Create your first letter
              <ArrowRight size={16} />
            </Link>
            <Link to="/letter/autumn-in-kyoto" className="btn btn-outline">
              <MailOpen size={16} />
              Open a sample letter
            </Link>
          </div>

          <div style={{ display: 'flex', gap: 22, marginTop: 28, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            <span>✦ Custom paper & ink</span>
            <span>✦ Wax seal reveal</span>
            <span>✦ Time-capsule delivery</span>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <img
            src="/stickers/pressed-leaf.svg"
            alt=""
            className="floating-stamp"
            style={{ position: 'absolute', top: -22, right: 6, width: 54, height: 54, zIndex: 5, pointerEvents: 'none' }}
          />
          <Envelope
            recipientName="Elena"
            senderName="Julian"
            isOpen={heroOpen}
            onToggle={() => setHeroOpen((v) => !v)}
          />
          {heroOpen && (
            <div
              className="surface-card paper-parchment typo-serif"
              style={{
                maxWidth: 420,
                margin: '14px auto 0',
                padding: '16px 20px',
                fontSize: '0.96rem',
              }}
            >
              “Every crisp morning here feels like a page turned too slowly...”
              <div style={{ marginTop: 10 }}>
                <Link
                  to="/letter/autumn-in-kyoto"
                  style={{ fontFamily: 'var(--font-sans)', fontSize: '0.84rem', color: 'var(--accent-seal)', fontWeight: 600 }}
                >
                  Read full recipient experience →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="container page-section">
        <h2 className="section-heading">Three signature experiences</h2>
        <p className="section-sub">
          The foundational pillars of POSTLY — built as modular React & Express building blocks.
        </p>

        <div className="grid-3">
          <div className="surface-card" style={{ padding: 24 }}>
            <MailOpen size={22} color="#9e3b33" />
            <h3 style={{ fontFamily: 'var(--font-serif)', margin: '12px 0 8px' }}>
              The Envelope Reveal
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', margin: 0 }}>
              Recipients arrive at a sealed envelope addressed to them and click the wax seal to
              reveal your letter.
            </p>
          </div>

          <div className="surface-card" style={{ padding: 24 }}>
            <Palette size={22} color="#9e3b33" />
            <h3 style={{ fontFamily: 'var(--font-serif)', margin: '12px 0 8px' }}>
              The Creative Studio
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', margin: 0 }}>
              Pick paper textures, handwritten or serif fonts, Polaroid memories, soundtrack, and
              hidden postscripts with live preview.
            </p>
          </div>

          <div className="surface-card" style={{ padding: 24 }}>
            <Clock size={22} color="#9e3b33" />
            <h3 style={{ fontFamily: 'var(--font-serif)', margin: '12px 0 8px' }}>
              The Time Capsule
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', margin: 0 }}>
              Schedule letters to unlock on future dates — birthdays, anniversaries, or New Year’s
              Day.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
