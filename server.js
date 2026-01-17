import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/mongo.js';

// Import routes
import userRoutes from './router/user.router.js';
import studentRoutes from './router/studentRoutes.js';
import teacherRoutes from './router/teacherRoutes.js';
import courseRoutes from './router/courseRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Connect to MongoDB
connectDB().catch(err => {
  console.error('Failed to connect to MongoDB:', err);
  process.exit(1);
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/courses', courseRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Student Management System API is running',
    endpoints: {
      users: '/api/users',
      students: '/api/students',
      teachers: '/api/teachers',
      courses: '/api/courses'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});