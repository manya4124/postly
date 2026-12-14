import mongoose from 'mongoose';

let isDbConnected = false;

/**
 * Connects to MongoDB when MONGO_URI is provided.
 * Falls back gracefully to in-memory demo mode if unavailable.
 */
export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.log('[POSTLY] MONGO_URI not set — running in in-memory demo mode.');
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    isDbConnected = true;
    console.log(`[POSTLY] MongoDB connected: ${mongoose.connection.host}`);
    return true;
  } catch (err) {
    console.warn(`[POSTLY] MongoDB unavailable (${err.message}). Continuing in in-memory demo mode.`);
    return false;
  }
}

export function getDbStatus() {
  return isDbConnected;
}
