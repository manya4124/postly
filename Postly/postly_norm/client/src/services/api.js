const API_BASE = '/api';

const FALLBACK_LETTERS = [
  {
    _id: 'let-1',
    slug: 'autumn-in-kyoto',
    title: 'Postcard from Autumn',
    recipientName: 'Elena',
    senderName: 'Julian',
    content: {
      greeting: 'My dearest Elena,',
      body: 'Every crisp morning here feels like a page turned too slowly. I tucked a pressed maple leaf inside this envelope so you can keep a piece of October on your desk.\n\nClick the folded note below when you get a quiet moment tonight.',
      closing: 'Always yours across the miles,\nJulian',
      hiddenNote: 'P.S. Look inside your coat pocket when you get home — there is a train ticket for Friday.',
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
    status: 'published',
    viewsCount: 14,
    updatedAt: '2026-10-18T18:15:00.000Z',
  },
  {
    _id: 'let-2',
    slug: 'midnight-birthday-capsule',
    title: 'Open On Your Birthday',
    recipientName: 'Maya',
    senderName: 'Sam',
    content: {
      greeting: 'Happy Birthday, Maya!',
      body: 'I sealed this three weeks ago so it would reach you right at midnight. Here is to another year of late-night tea, half-finished sketchbooks, and unexpected train rides.',
      closing: 'With all my cheer,\nSam',
      hiddenNote: 'Make a wish before blowing out the candles — dinner is on me this Saturday.',
    },
    designSettings: {
      aesthetic: 'dreamy',
      paperStyle: 'blush',
      typography: 'handwritten',
      sealType: 'heart-gold',
      envelopeColor: '#f7e4e1',
      animation: 'sparkles',
      includeMusic: false,
      stickers: ['star-stamp'],
    },
    status: 'scheduled',
    viewsCount: 0,
    updatedAt: '2026-11-02T10:00:00.000Z',
  },
  {
    _id: 'let-3',
    slug: 'sunday-coffee-draft',
    title: 'Notes from a Rainy Sunday',
    recipientName: 'Leo',
    senderName: 'Clara',
    content: {
      greeting: 'Hey Leo,',
      body: 'Drafting a quick little letter while the kettle boils. Still picking out which Polaroids to tuck inside.',
      closing: 'Talk soon,\nClara',
      hiddenNote: '',
    },
    designSettings: {
      aesthetic: 'minimal',
      paperStyle: 'cream',
      typography: 'modern',
      sealType: 'postage-stamp',
      envelopeColor: '#eceae4',
      animation: 'none',
      includeMusic: false,
      stickers: [],
    },
    status: 'draft',
    viewsCount: 0,
    updatedAt: '2026-12-01T09:20:00.000Z',
  },
];

const FALLBACK_TEMPLATES = [
  {
    slug: 'vintage-parchment',
    name: 'Vintage Parchment',
    theme: 'Vintage',
    description: 'Warm aged paper, classic serif ink, and a crimson wax seal.',
    previewAccent: '#9e3b33',
    defaults: {
      aesthetic: 'vintage',
      paperStyle: 'parchment',
      typography: 'serif',
      sealType: 'wax-crimson',
      envelopeColor: '#f3ead8',
      animation: 'petals',
    },
  },
  {
    slug: 'dreamy-blush',
    name: 'Dreamy Blush',
    theme: 'Dreamy',
    description: 'Soft rose stationery, handwritten script, and gentle sparkles.',
    previewAccent: '#c46c7a',
    defaults: {
      aesthetic: 'dreamy',
      paperStyle: 'blush',
      typography: 'handwritten',
      sealType: 'heart-gold',
      envelopeColor: '#f7e4e1',
      animation: 'sparkles',
    },
  },
  {
    slug: 'editorial-minimal',
    name: 'Editorial Minimal',
    theme: 'Minimal',
    description: 'Crisp cotton cream card, clean sans-serif, and airmail stamp.',
    previewAccent: '#2f4550',
    defaults: {
      aesthetic: 'minimal',
      paperStyle: 'cream',
      typography: 'modern',
      sealType: 'postage-stamp',
      envelopeColor: '#eceae4',
      animation: 'none',
    },
  },
  {
    slug: 'typewriter-journal',
    name: 'Typewriter Journal',
    theme: 'Playful',
    description: 'Ruled notebook sheets, monospace keys, and star sticker seal.',
    previewAccent: '#586f56',
    defaults: {
      aesthetic: 'playful',
      paperStyle: 'notebook',
      typography: 'typewriter',
      sealType: 'star-sticker',
      envelopeColor: '#e8efe6',
      animation: 'particles',
    },
  },
];

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchLetters() {
  try {
    const data = await request('/letters');
    return data.letters;
  } catch {
    return FALLBACK_LETTERS;
  }
}

export async function fetchLetterBySlug(slug) {
  try {
    const data = await request(`/letters/${slug}`);
    return data.letter;
  } catch {
    return FALLBACK_LETTERS.find((l) => l.slug === slug) || FALLBACK_LETTERS[0];
  }
}

export async function publishLetter(letterPayload) {
  try {
    const data = await request('/letters', {
      method: 'POST',
      body: JSON.stringify(letterPayload),
    });
    return data.letter;
  } catch {
    return {
      ...letterPayload,
      _id: `local-${Date.now()}`,
      slug: letterPayload.slug || 'autumn-in-kyoto',
      status: 'published',
      viewsCount: 0,
    };
  }
}

export async function fetchTemplates() {
  try {
    const data = await request('/templates');
    return data.templates;
  } catch {
    return FALLBACK_TEMPLATES;
  }
}
