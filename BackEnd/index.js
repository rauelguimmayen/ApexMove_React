import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/db.js';
import { createUserTable } from './models/userModel.js';
import { createWorkoutTable } from './models/workoutModel.js';
import userRoutes from './routes/userRoutes.js';
import workoutRoutes from './routes/workoutRoutes.js';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await createUserTable();
  await createWorkoutTable();

  try {
    await pool.query('SELECT NOW()');
    console.log('✅ PostgreSQL connected');

    // await createTable();
    // console.log('✅ Tables initialized');

    app.use('/users', userRoutes);
    app.use('/workouts', workoutRoutes);

    app.use((req, res) => {
      res.status(404).json({ error: 'Route not found' });
    });

    app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(500).json({ error: 'Internal server error' });
    });

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();