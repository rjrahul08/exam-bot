const mongoose = require('mongoose');

module.exports = async function connectDB() {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    throw new Error('MONGODB_URI is required in environment variables.');
  }

  await mongoose.connect(mongoURI, {
    autoIndex: process.env.NODE_ENV !== 'production'
  });

  console.log('MongoDB connected');
};
