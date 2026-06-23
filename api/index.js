const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const dns = require("dns");

dns.setServers(['8.8.8.8','1.1.1.1']);

const userRoutes = require('./routes/users');

const app = express();

// 📌 Middleware
app.use(cors({
  origin: '*', // Production এ specific domain দিন
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 📌 Database Connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database Name: ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// 📌 Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 Express API with MongoDB is running!',
    endpoints: {
      users: {
        getAll: 'GET /api/users',
        getOne: 'GET /api/users/:id',
        create: 'POST /api/users',
        update: 'PUT /api/users/:id',
        delete: 'DELETE /api/users/:id',
        search: 'GET /api/users/search/:query'
      },
      health: 'GET /api/health'
    },
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', async (req, res) => {
  const dbState = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  
  res.json({
    status: 'OK',
    database: states[dbState],
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// User routes
app.use('/api/users', userRoutes);

// 📌 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.originalUrl} not found`
  });
});

// 📌 Error Handler
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// 📌 Connect to Database
connectDB();

// 📌 Start Server (Local Development)
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

// Export for Vercel
module.exports = app;