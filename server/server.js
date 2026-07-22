require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const seedCourses = require('./seeds/courses');

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();
  await seedCourses();
  
  app.listen(PORT, () => {
    console.log(`🚀 PathFinder AI Server running on port ${PORT}`);
    console.log(`📍 http://localhost:${PORT}`);
  });
};

start();
