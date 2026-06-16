const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const corsOptions = {
  origin: "*",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/meals', require('./routes/mealRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.get('/', (req, res) => {
  console.log("Request received at root!");
  res.send('Hello World!');
});

// Database Connection
const PROD_MONGO_URI = process.env.PROD_MONGO_URI;
if (!PROD_MONGO_URI || typeof PROD_MONGO_URI !== 'string' || PROD_MONGO_URI.trim() === '') {
  console.error('❌ Missing required environment variable: PROD_MONGO_URI');
  console.error('Please set PROD_MONGO_URI in your .env or environment before starting the app.');
  process.exit(1);
}

const connectDB = async () => {
  try {
    await mongoose.connect(PROD_MONGO_URI);
    console.log('✅ MongoDB Connected Successfully');
  } catch (err) {
    console.error('❌ MongoDB Connection Failed:');
    console.error(err.message);
    process.exit(1);
  }
};

connectDB();

const PORT = 8080;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));