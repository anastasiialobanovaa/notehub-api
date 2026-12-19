import mongoose from 'mongoose';

export const connectMongoDB = async () => {
  const url = process.env.MONGO_URL;
  if (!url) {
    throw new Error('MONGO_URL is not set');
  }

  await mongoose.connect(url);
  console.log(`MongoDB connected (database: ${mongoose.connection.name})`);
};
