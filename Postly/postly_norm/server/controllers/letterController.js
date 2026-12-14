import crypto from 'node:crypto';
import Letter from '../models/Letter.js';
import { getDbStatus } from '../config/db.js';

// Seeded in-memory letters for immediate demo experience without MongoDB
const demoLetters = [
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
    firstOpenedAt: '2026-10-18T19:40:00.000Z',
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
    firstOpenedAt: null,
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
    firstOpenedAt: null,
    updatedAt: '2026-12-01T09:20:00.000Z',
  },
];

export async function listLetters(req, res, next) {
  try {
    if (getDbStatus()) {
      const letters = await Letter.find().sort({ updatedAt: -1 }).lean();
      return res.json({ letters });
    }
    return res.json({ letters: demoLetters });
  } catch (err) {
    return next(err);
  }
}

export async function getLetterBySlug(req, res, next) {
  try {
    const { slug } = req.params;
    if (getDbStatus()) {
      const letter = await Letter.findOneAndUpdate(
        { slug },
        { $inc: { viewsCount: 1 }, $setOnInsert: {} },
        { new: true }
      ).lean();
      if (!letter) return res.status(404).json({ error: 'Letter not found.' });
      return res.json({ letter });
    }

    const found = demoLetters.find((l) => l.slug === slug);
    if (!found) return res.status(404).json({ error: 'Letter not found.' });
    found.viewsCount += 1;
    if (!found.firstOpenedAt) found.firstOpenedAt = new Date().toISOString();
    return res.json({ letter: found });
  } catch (err) {
    return next(err);
  }
}

export async function createLetter(req, res, next) {
  try {
    const payload = req.body || {};
    const slug =
      payload.slug ||
      `${(payload.title || 'letter')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')}-${crypto.randomBytes(2).toString('hex')}`;

    const newLetter = {
      _id: `let-${Date.now()}`,
      slug,
      title: payload.title || 'Untitled Letter',
      recipientName: payload.recipientName || 'Dear Friend',
      senderName: payload.senderName || 'Sincerely',
      content: payload.content || { greeting: '', body: '', closing: '', hiddenNote: '' },
      designSettings: payload.designSettings || {
        aesthetic: 'vintage',
        paperStyle: 'parchment',
        typography: 'serif',
        sealType: 'wax-crimson',
        envelopeColor: '#f3ead8',
        animation: 'petals',
        includeMusic: false,
      },
      status: payload.status || 'published',
      viewsCount: 0,
      firstOpenedAt: null,
      updatedAt: new Date().toISOString(),
    };

    if (getDbStatus()) {
      const created = await Letter.create({ ...newLetter, userId: req.user.id });
      return res.status(201).json({ letter: created });
    }

    demoLetters.unshift(newLetter);
    return res.status(201).json({ letter: newLetter });
  } catch (err) {
    return next(err);
  }
}
