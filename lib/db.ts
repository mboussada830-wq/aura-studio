import mongoose from 'mongoose';

/**
 * Unlike the main Aura Studio app, MongoDB is entirely optional here.
 * This page is meant to deploy with zero configuration while the real
 * site (and its database) are still being built. If MONGODB_URI isn't
 * set, every caller of this function gets `null` back and should treat
 * persistence as skipped — email notification is the source of truth
 * for signups until the database is wired up.
 */
export async function tryConnectToDatabase(): Promise<typeof mongoose | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  try {
    if (mongoose.connection.readyState === 1) return mongoose;
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    return mongoose;
  } catch (error) {
    console.error('[db] Optional MongoDB connection failed, continuing without it:', error);
    return null;
  }
}
