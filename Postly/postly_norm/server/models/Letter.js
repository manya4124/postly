import mongoose from 'mongoose';

const letterSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    recipientName: { type: String, default: 'Dearest Friend', trim: true },
    senderName: { type: String, default: 'With love', trim: true },
    content: {
      greeting: { type: String, default: '' },
      body: { type: String, default: '' },
      closing: { type: String, default: '' },
      hiddenNote: { type: String, default: '' },
    },
    designSettings: {
      aesthetic: { type: String, default: 'vintage' },
      paperStyle: { type: String, default: 'parchment' },
      typography: { type: String, default: 'serif' },
      sealType: { type: String, default: 'wax-crimson' },
      envelopeColor: { type: String, default: '#f3ead8' },
      animation: { type: String, default: 'petals' },
      includeMusic: { type: Boolean, default: false },
      stickers: [{ id: String, x: Number, y: Number }],
    },
    privacy: {
      isPasswordProtected: { type: Boolean, default: false },
      passwordHash: { type: String, default: null },
      unlockAt: { type: Date, default: null },
      expiresAt: { type: Date, default: null },
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'scheduled'],
      default: 'draft',
    },
    viewsCount: { type: Number, default: 0 },
    firstOpenedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.model('Letter', letterSchema);
