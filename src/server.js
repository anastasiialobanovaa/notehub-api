import { app } from './app.js';
import { connectMongoDB } from './db/connectMongoDB.js';

const PORT = Number(process.env.PORT) || 3000;

try {
  await connectMongoDB();
  app.listen(PORT, () => {
    console.log(`NoteHub API is running on port ${PORT}`);
  });
} catch (error) {
  console.error('Failed to start the server:', error.message);
  process.exit(1);
}
