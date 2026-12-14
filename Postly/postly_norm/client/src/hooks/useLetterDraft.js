import { useEffect, useState } from 'react';

const STORAGE_KEY = 'postly_studio_draft_v1';

const DEFAULT_DRAFT = {
  title: 'A Little Piece of October',
  recipientName: 'Elena',
  senderName: 'Julian',
  content: {
    greeting: 'My dearest Elena,',
    body: 'I wanted to send something warmer than a plain text message. Pick your favorite paper, tuck in a few Polaroids, and seal it with wax before sharing the link.',
    closing: 'Warmly,\nJulian',
    hiddenNote: 'Meet me at the corner bakery at 5 PM.',
  },
  designSettings: {
    aesthetic: 'vintage',
    paperStyle: 'parchment',
    typography: 'serif',
    sealType: 'wax-crimson',
    envelopeColor: '#f3ead8',
    animation: 'petals',
    includeMusic: true,
    stickers: ['wax-seal', 'pressed-leaf'],
  },
};

export function useLetterDraft(initialOverrides = null) {
  const [draft, setDraft] = useState(() => {
    if (initialOverrides) {
      return {
        ...DEFAULT_DRAFT,
        designSettings: { ...DEFAULT_DRAFT.designSettings, ...initialOverrides },
      };
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_DRAFT;
    } catch {
      return DEFAULT_DRAFT;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [draft]);

  const updateField = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const updateContent = (field, value) => {
    setDraft((prev) => ({
      ...prev,
      content: { ...prev.content, [field]: value },
    }));
  };

  const updateDesign = (field, value) => {
    setDraft((prev) => ({
      ...prev,
      designSettings: { ...prev.designSettings, [field]: value },
    }));
  };

  const toggleSticker = (stickerId) => {
    setDraft((prev) => {
      const current = prev.designSettings.stickers || [];
      const exists = current.includes(stickerId);
      const next = exists ? current.filter((s) => s !== stickerId) : [...current, stickerId];
      return {
        ...prev,
        designSettings: { ...prev.designSettings, stickers: next },
      };
    });
  };

  return { draft, setDraft, updateField, updateContent, updateDesign, toggleSticker };
}
