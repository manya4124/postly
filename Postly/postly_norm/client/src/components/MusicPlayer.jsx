import { useState } from 'react';
import { Disc3, Pause, Play } from 'lucide-react';

export default function MusicPlayer({ trackTitle = 'Vinyl Rain & Piano — Lo-Fi Soundtrack' }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      style={{
        marginTop: 16,
        padding: '10px 14px',
        borderRadius: 12,
        background: 'rgba(43, 36, 31, 0.05)',
        border: '1px solid rgba(43, 36, 31, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        fontFamily: 'var(--font-sans)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Disc3 size={20} color="#9e3b33" />
        <div>
          <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{trackTitle}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {playing ? 'Playing letter soundtrack (demo)' : 'Autoplay disabled — press play to listen'}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-outline btn-sm"
        onClick={() => setPlaying((p) => !p)}
      >
        {playing ? <Pause size={14} /> : <Play size={14} />}
        {playing ? 'Pause' : 'Play'}
      </button>
    </div>
  );
}
