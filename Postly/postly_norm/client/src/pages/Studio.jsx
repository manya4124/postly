import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Send } from 'lucide-react';
import Envelope from '../components/Envelope';
import LetterCanvas from '../components/LetterCanvas';
import StickerPanel from '../components/StickerPanel';
import { useLetterDraft } from '../hooks/useLetterDraft';
import { publishLetter } from '../services/api';

export default function Studio() {
  const location = useLocation();
  const navigate = useNavigate();
  const { draft, updateField, updateContent, updateDesign, toggleSticker } = useLetterDraft(
    location.state?.templateDefaults || null
  );
  const [previewMode, setPreviewMode] = useState('letter');
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [publishedSlug, setPublishedSlug] = useState(null);

  const handlePublish = async () => {
    const saved = await publishLetter({ ...draft, status: 'published' });
    setPublishedSlug(saved.slug);
  };

  return (
    <section className="container page-section">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <span className="pill-tag">02 · Letter Studio</span>
          <h1 className="section-heading" style={{ marginTop: 8 }}>
            Design your letter
          </h1>
          <p className="section-sub" style={{ marginBottom: 0 }}>
            Customize paper, typography, seals, and hidden notes with instant live preview.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {publishedSlug && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => navigate(`/letter/${publishedSlug}`)}
            >
              <Check size={14} />
              Open Link
            </button>
          )}
          <button type="button" className="btn btn-primary" onClick={handlePublish}>
            <Send size={15} />
            Seal & Generate Link
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="surface-card" style={{ padding: 24, display: 'grid', gap: 16 }}>
          <div className="grid-2" style={{ gap: 12 }}>
            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>Recipient</div>
              <input
                className="input-field"
                value={draft.recipientName}
                onChange={(e) => updateField('recipientName', e.target.value)}
              />
            </label>
            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>From</div>
              <input
                className="input-field"
                value={draft.senderName}
                onChange={(e) => updateField('senderName', e.target.value)}
              />
            </label>
          </div>

          <label>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>Letter Title</div>
            <input
              className="input-field"
              value={draft.title}
              onChange={(e) => updateField('title', e.target.value)}
            />
          </label>

          <label>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>Greeting</div>
            <input
              className="input-field"
              value={draft.content.greeting}
              onChange={(e) => updateContent('greeting', e.target.value)}
            />
          </label>

          <label>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>Message</div>
            <textarea
              className="textarea-field"
              rows={5}
              value={draft.content.body}
              onChange={(e) => updateContent('body', e.target.value)}
            />
          </label>

          <label>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>
              Hidden Folded Note (optional)
            </div>
            <input
              className="input-field"
              value={draft.content.hiddenNote}
              onChange={(e) => updateContent('hiddenNote', e.target.value)}
              placeholder="A secret P.S. revealed on click..."
            />
          </label>

          <div className="grid-2" style={{ gap: 12 }}>
            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>Paper Style</div>
              <select
                className="select-field"
                value={draft.designSettings.paperStyle}
                onChange={(e) => updateDesign('paperStyle', e.target.value)}
              >
                <option value="parchment">Vintage Parchment</option>
                <option value="blush">Blush Pink</option>
                <option value="cream">Classic Cream</option>
                <option value="notebook">Notebook Paper</option>
              </select>
            </label>

            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>Typography</div>
              <select
                className="select-field"
                value={draft.designSettings.typography}
                onChange={(e) => updateDesign('typography', e.target.value)}
              >
                <option value="serif">Elegant Serif</option>
                <option value="handwritten">Handwritten</option>
                <option value="modern">Modern Minimal</option>
                <option value="typewriter">Typewriter</option>
              </select>
            </label>
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>Envelope Seal</div>
              <select
                className="select-field"
                value={draft.designSettings.sealType}
                onChange={(e) => updateDesign('sealType', e.target.value)}
              >
                <option value="wax-crimson">Crimson Wax Seal</option>
                <option value="heart-gold">Gold Heart Seal</option>
                <option value="star-sticker">Sage Star Sticker</option>
                <option value="postage-stamp">Airmail Stamp</option>
              </select>
            </label>

            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>Atmosphere</div>
              <select
                className="select-field"
                value={draft.designSettings.animation}
                onChange={(e) => updateDesign('animation', e.target.value)}
              >
                <option value="petals">Falling Petals</option>
                <option value="sparkles">Sparkles</option>
                <option value="particles">Floating Particles</option>
                <option value="none">No Animation</option>
              </select>
            </label>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.9rem' }}>
            <input
              type="checkbox"
              checked={Boolean(draft.designSettings.includeMusic)}
              onChange={(e) => updateDesign('includeMusic', e.target.checked)}
            />
            Include tiny soundtrack player inside the letter
          </label>

          <StickerPanel
            selectedStickers={draft.designSettings.stickers}
            onToggle={toggleSticker}
          />
        </div>

        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <button
              type="button"
              className={`btn btn-sm ${previewMode === 'letter' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setPreviewMode('letter')}
            >
              Letter Preview
            </button>
            <button
              type="button"
              className={`btn btn-sm ${previewMode === 'envelope' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setPreviewMode('envelope')}
            >
              Envelope Preview
            </button>
          </div>

          {previewMode === 'letter' ? (
            <LetterCanvas letter={draft} />
          ) : (
            <div className="surface-card" style={{ padding: '36px 20px' }}>
              <Envelope
                recipientName={draft.recipientName}
                senderName={draft.senderName}
                sealType={draft.designSettings.sealType}
                envelopeColor={draft.designSettings.envelopeColor}
                isOpen={envelopeOpen}
                onToggle={() => setEnvelopeOpen((v) => !v)}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
