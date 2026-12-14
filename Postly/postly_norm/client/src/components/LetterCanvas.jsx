import { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import PhotoGallery from './PhotoGallery';
import MusicPlayer from './MusicPlayer';

export default function LetterCanvas({ letter, compact = false }) {
  const [noteRevealed, setNoteRevealed] = useState(false);

  const design = letter?.designSettings || {};
  const paperClass = `paper-${design.paperStyle || 'parchment'}`;
  const typoClass = `typo-${design.typography || 'serif'}`;
  const stickers = design.stickers || [];

  return (
    <article
      className={`${paperClass} ${typoClass}`}
      style={{
        borderRadius: 18,
        padding: compact ? '24px' : '36px 38px',
        boxShadow: 'var(--shadow-paper)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {design.animation && design.animation !== 'none' && (
        <div
          style={{
            position: 'absolute',
            top: 14,
            right: 16,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            padding: '3px 10px',
            borderRadius: 999,
            background: 'rgba(255,255,255,0.65)',
            color: 'var(--text-muted)',
          }}
        >
          <Sparkles size={12} />
          {design.animation}
        </div>
      )}

      {stickers.length > 0 && (
        <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
          {stickers.map((s) => (
            <img
              key={s}
              src={`/stickers/${s}.svg`}
              alt={s}
              style={{ width: 38, height: 38, filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.12))' }}
            />
          ))}
        </div>
      )}

      <div style={{ fontSize: '0.82rem', fontFamily: 'var(--font-sans)', color: 'var(--text-muted)', marginBottom: 8 }}>
        {letter?.title || 'Untitled Letter'}
      </div>

      <h3 style={{ margin: '0 0 16px', fontSize: '1.38rem', fontWeight: 600 }}>
        {letter?.content?.greeting || `Dear ${letter?.recipientName || 'Friend'},`}
      </h3>

      <div style={{ whiteSpace: 'pre-line', lineHeight: 1.75, marginBottom: 22 }}>
        {letter?.content?.body || 'Write your story here...'}
      </div>

      {!compact && <PhotoGallery />}

      {design.includeMusic && <MusicPlayer />}

      {letter?.content?.hiddenNote && (
        <div
          style={{
            marginTop: 20,
            padding: '14px 16px',
            borderRadius: 12,
            border: '1px dashed rgba(158, 59, 51, 0.35)',
            background: 'rgba(255, 255, 255, 0.55)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setNoteRevealed((v) => !v)}
          >
            <Eye size={14} />
            {noteRevealed ? 'Fold hidden note' : 'Unfold secret postscript'}
          </button>
          {noteRevealed && (
            <p style={{ margin: '10px 0 0', fontSize: '0.94rem', color: 'var(--accent-seal)' }}>
              {letter.content.hiddenNote}
            </p>
          )}
        </div>
      )}

      <div style={{ marginTop: 24, whiteSpace: 'pre-line', fontWeight: 500 }}>
        {letter?.content?.closing || `Warmly,\n${letter?.senderName || 'Sender'}`}
      </div>
    </article>
  );
}
