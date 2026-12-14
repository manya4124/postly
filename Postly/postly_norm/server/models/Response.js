import mongoose from 'mongoose';

const responseSchema = new mongoose.Schema(
  {
    letterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Letter', required: true },
    authorName: { type: String, default: 'Recipient' },
    reaction: { type: String, default: 'heart' },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Response', responseSchema);
