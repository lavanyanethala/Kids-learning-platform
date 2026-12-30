require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const contentRoutes = require('./routes/contentRoutes');
const parentRoutes = require('./routes/parentRoutes');
const ttsRoutes = require('./routes/ttsRoutes');
const { seedDatabase } = require('./seed/seedData');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

let dbMode = 'connecting';

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'LittleStars Backend',
    db: mongoose.connection.readyState === 1 ? dbMode : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/content', contentRoutes);
app.use('/api/parent', parentRoutes);
app.use('/api/tts', ttsRoutes);

async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 4000 });
      dbMode = 'mongodb';
      console.log('Connected to MongoDB:', mongoUri);
      await seedDatabase();
      return;
    } catch (err) {
      console.warn('MongoDB URI connection failed, falling back to mongodb-memory-server:', err.message);
    }
  }

  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  await mongoose.connect(uri);
  dbMode = 'memory-server';
  console.log('Connected to mongodb-memory-server at', uri);
  await seedDatabase();
}

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`LittleStars Backend running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start LittleStars Backend:', err);
    process.exit(1);
  });
