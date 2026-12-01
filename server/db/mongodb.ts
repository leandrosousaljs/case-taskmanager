import mongoose from 'mongoose';

const DB_URI = process.env.MONGODB_URI;

if (!DB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

const cached = globalThis as typeof globalThis & {
  mongoose?: typeof mongoose;
  mongoosePromise?: Promise<typeof mongoose>;
};

export const connectToDatabase = async () => {
  try {
    if (cached.mongoose) {
      return cached.mongoose;
    }

    if (!cached.mongoosePromise) {
      cached.mongoosePromise = mongoose.connect(DB_URI);
    }

    cached.mongoose = await cached.mongoosePromise;
    console.log('Connected to database');
  } catch (error) {
    console.error('Error connecting to database:', error);
  }

  return cached.mongoose;
};
