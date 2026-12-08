import mongoose from 'mongoose';
const URI = process.env.MONGODB_URI;
if (!URI) throw new Error('MONGODB_URI is missing. Add it to .env.local or Vercel Environment Variables.');
let cache = global.mongooseCache;
if (!cache) cache = global.mongooseCache = { conn: null, promise: null };
export default async function connectDB() {
  if (cache.conn) return cache.conn;
  if (!cache.promise) cache.promise = mongoose.connect(URI, { bufferCommands: false, serverSelectionTimeoutMS: 10000 });
  try { cache.conn = await cache.promise; } catch (error) { cache.promise = null; throw error; }
  return cache.conn;
}
