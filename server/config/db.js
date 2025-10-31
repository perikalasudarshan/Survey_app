const mongoose = require('mongoose');

const connectDB = async () => {
  // Default to local MongoDB (use .env MONGO_URI to override)
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/';
  try {
    await mongoose.connect(uri, {
      // options are not required for mongoose v6+
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
