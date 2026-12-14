export default function Envelope({
  recipientName = 'Elena',
  senderName = 'Julian',
  envelopeColor = '#f3ead8',
  sealType = 'wax-crimson',
  isOpen = false,
  onToggle,
}) {
  const sealGlyph =
    sealType === 'heart-gold' ? '♥' : sealType === 'star-sticker' ? '★' : sealType === 'postage-stamp' ? '✉' : 'P';

  const sealStyle =
    sealType === 'heart-gold'
      ? { background: 'radial-gradient(circle at 35% 30%, #e1b866, #a87b28)' }
      : sealType === 'star-sticker'
        ? { background: 'radial-gradient(circle at 35% 30%, #6f8b6c, #496047)' }
        : sealType === 'postage-stamp'
          ? { background: 'radial-gradient(circle at 35% 30%, #445f70, #283b47)', borderRadius: '8px' }
          : undefined;

  return (
    <div className="envelope-stage">
      <div
        className={`envelope-wrapper ${isOpen ? 'open' : ''}`}
        style={{ background: envelopeColor }}
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle?.();
          }
        }}
        aria-label={isOpen ? 'Close envelope' : 'Click seal to open envelope'}
      >
        <div className="envelope-flap" />

        <img
          src="/assets/postmark.svg"
          alt=""
          style={{
            position: 'absolute',
            top: 16,
            right: 18,
            width: 72,
            height: 72,
            opacity: 0.72,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        <button
          type="button"
          className="wax-seal-btn"
          style={sealStyle}
          aria-label="Break wax seal"
        >
          {sealGlyph}
        </button>

        <div className="envelope-pocket">
          <div className="envelope-address">
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.08em', color: '#7a6c5d', textTransform: 'uppercase' }}>
              Delivered via POSTLY
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', fontWeight: 600 }}>
              To: {recipientName}
            </div>
            <div style={{ fontSize: '0.84rem', color: '#6e6259' }}>From: {senderName}</div>
          </div>
        </div>
      </div>

      <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
        {isOpen ? 'Envelope unsealed — click again to fold shut' : 'Click the wax seal to open your mail'}
      </span>
    </div>
  );
}
