const demoTemplates = [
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

export async function listTemplates(_req, res) {
  return res.json({ templates: demoTemplates });
}
