import { useState } from 'react';
import { Camera } from 'lucide-react';

const SAMPLE_POLAROIDS = [
  { id: 'p1', caption: 'Golden hour walk, Oct 14', tone: 'linear-gradient(135deg, #e8c39e, #b87b56)' },
  { id: 'p2', caption: 'Coffee by the window', tone: 'linear-gradient(135deg, #c7d3c0, #7c9376)' },
  { id: 'p3', caption: 'Window seat sketches', tone: 'linear-gradient(135deg, #d8c8dc, #947ea0)' },
];

export default function PhotoGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ margin: '18px 0', fontFamily: 'var(--font-sans)' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          marginBottom: 10,
        }}
      >
        <Camera size={14} />
        Memory Scrapbook (click a Polaroid to expand)
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {SAMPLE_POLAROIDS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(selected?.id === item.id ? null : item)}
            style={{
              background: '#fff',
              border: '1px solid #e4ddd1',
              borderRadius: 8,
              padding: '8px 8px 14px',
              width: 124,
              cursor: 'pointer',
              boxShadow: '0 6px 14px rgba(0,0,0,0.07)',
              transform: `rotate(${idx === 1 ? 2 : -2}deg)`,
              textAlign: 'left',
            }}
          >
            <div
              style={{
                height: 76,
                borderRadius: 4,
                background: item.tone,
                marginBottom: 8,
              }}
            />
            <div style={{ fontFamily: 'var(--font-hand)', fontSize: '0.95rem', color: '#473e37' }}>
              {item.caption}
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          style={{
            marginTop: 12,
            padding: '10px 14px',
            borderRadius: 10,
            background: 'rgba(255,255,255,0.75)',
            border: '1px solid var(--border-paper)',
            fontSize: '0.88rem',
          }}
        >
          Expanded memory: <strong>{selected.caption}</strong>
        </div>
      )}
    </div>
  );
}
