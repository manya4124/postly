import mongoose from 'mongoose';

const templateSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    theme: { type: String, required: true },
    description: { type: String, default: '' },
    previewAccent: { type: String, default: '#a83f39' },
    defaults: {
      aesthetic: String,
      paperStyle: String,
      typography: String,
      sealType: String,
      envelopeColor: String,
      animation: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Template', templateSchema);
