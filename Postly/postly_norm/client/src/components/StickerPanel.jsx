const AVAILABLE_STICKERS = [
  { id: 'wax-seal', label: 'Wax Seal' },
  { id: 'pressed-leaf', label: 'Pressed Leaf' },
  { id: 'star-stamp', label: 'Gold Star' },
];

export default function StickerPanel({ selectedStickers = [], onToggle }) {
  return (
    <div>
      <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 8 }}>
        Decorations & Stickers
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {AVAILABLE_STICKERS.map((sticker) => {
          const active = selectedStickers.includes(sticker.id);
          return (
            <button
              key={sticker.id}
              type="button"
              onClick={() => onToggle(sticker.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '7px 12px',
                borderRadius: 12,
                cursor: 'pointer',
                border: active ? '1.5px solid var(--accent-seal)' : '1px solid var(--border-paper)',
                background: active ? 'rgba(158, 59, 51, 0.08)' : '#fffefb',
              }}
            >
              <img src={`/stickers/${sticker.id}.svg`} alt={sticker.label} style={{ width: 22, height: 22 }} />
              <span style={{ fontSize: '0.85rem' }}>{sticker.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
