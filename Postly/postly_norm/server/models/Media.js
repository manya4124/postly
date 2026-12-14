import mongoose from 'mongoose';

const mediaSchema = new mongoose.Schema(
  {
    letterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Letter', required: true },
    fileUrl: { type: String, required: true },
    type: { type: String, enum: ['image', 'audio'], required: true },
    caption: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Media', mediaSchema);
