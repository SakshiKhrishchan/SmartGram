const mongoose = require('mongoose');
async function connectDB() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not configured. Copy backend/.env.example to backend/.env and set it.');
  mongoose.set('strictQuery', true);
  const connection = mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000, connectTimeoutMS: 10000 });
  let timer;
  const timeout = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('MongoDB connection timed out after 15 seconds. Check DNS, outbound port 27017, and Atlas Network Access.')), 15000); });
  try {
    await Promise.race([connection, timeout]);
  } catch (error) {
    mongoose.disconnect().catch(() => undefined);
    throw error;
  } finally {
    clearTimeout(timer);
  }
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
}
module.exports = connectDB;
