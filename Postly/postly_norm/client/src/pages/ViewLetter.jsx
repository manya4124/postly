import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, Reply, Sparkles } from 'lucide-react';
import Envelope from '../components/Envelope';
import LetterCanvas from '../components/LetterCanvas';
import { fetchLetterBySlug } from '../services/api';

export default function ViewLetter() {
  const { slug } = useParams();
  const [letter, setLetter] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [reaction, setReaction] = useState(null);

  useEffect(() => {
    setIsOpen(false);
    setReaction(null);
    fetchLetterBySlug(slug || 'autumn-in-kyoto').then(setLetter);
  }, [slug]);

  if (!letter) {
    return (
      <section className="container page-section" style={{ textAlign: 'center' }}>
        Loading your envelope...
      </section>
    );
  }

  return (
    <section className="container page-section" style={{ maxWidth: 760 }}>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <span className="pill-tag">04 · Open Your Mail</span>
        <h1 className="section-heading" style={{ marginTop: 10 }}>
          A letter for {letter.recipientName}
        </h1>
        <p className="section-sub" style={{ marginBottom: 0 }}>
          {isOpen ? 'Unsealed and ready to read.' : 'Break the seal below to reveal your message.'}
        </p>
      </div>

      <Envelope
        recipientName={letter.recipientName}
        senderName={letter.senderName}
        envelopeColor={letter.designSettings?.envelopeColor}
        sealType={letter.designSettings?.sealType}
        isOpen={isOpen}
        onToggle={() => setIsOpen((v) => !v)}
      />

      {isOpen && (
        <div style={{ marginTop: 32 }}>
          <LetterCanvas letter={letter} />

          <div
            className="surface-card"
            style={{
              marginTop: 20,
              padding: '16px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>React:</span>
              {['♥ Loved it', '✨ Made my day', '☕ Thank you'].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`btn btn-sm ${reaction === item ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setReaction(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <Link to="/studio" className="btn btn-outline btn-sm">
              <Reply size={14} />
              Write a Reply
            </Link>
          </div>

          {reaction && (
            <div style={{ textAlign: 'center', marginTop: 12, fontSize: '0.86rem', color: 'var(--accent-seal)' }}>
              <Heart size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Reaction recorded: {reaction} <Sparkles size={13} style={{ verticalAlign: '-2px' }} />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
