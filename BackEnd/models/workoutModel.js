import pool from '../config/db.js';

// ─── Create Table ─────────────────────────────────────────────────
export const createWorkoutTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS workouts (
      id          SERIAL PRIMARY KEY,
      user_id     INTEGER       NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name        VARCHAR(50)   UNIQUE NOT NULL,
      duration    VARCHAR(50)   NOT NULL,
      status      VARCHAR(50)   DEFAULT 'Pending',
      created_at  TIMESTAMP     DEFAULT NOW(),
      updated_at  TIMESTAMP     DEFAULT NOW()
    );
  `);
};

// ─── Create Workout ───────────────────────────────────────────────
export const create = async ({ userId, name, duration, status }) => {
  const result = await pool.query(
    `INSERT INTO workouts (user_id, name, duration, status)
     VALUES ($1, $2, $3, $4)
     RETURNING id, user_id, name, duration, status, created_at`,
    [userId, name, duration, status]
  );
  return result.rows[0];
};

// ─── Find by ID ───────────────────────────────────────────────────
export const findByUserId = async (userId) => {
  const result = await pool.query(
    `SELECT * FROM workouts WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId]
  );
  return result.rows;
};

// ─── Update Workout (partial) ──────────────────────────────────────
export const update = async (id, fields) => {
  const allowed = ['name', 'duration', 'status'];
  const keys = Object.keys(fields).filter(
    (key) => allowed.includes(key) && fields[key] !== undefined
  );

  if (keys.length === 0) {
    throw new Error('No valid fields provided to update');
  }

  const setClause = keys
    .map((key, i) => `${key} = $${i + 1}`)
    .join(', ');

  const values = keys.map((key) => fields[key]);

  const result = await pool.query(
    `UPDATE workouts
     SET ${setClause}, updated_at = NOW()
     WHERE id = $${keys.length + 1}
     RETURNING *`,
    [...values, id]
  );

  return result.rows[0] || null;
};

// ─── Delete Workout ───────────────────────────────────────────────
export const deleteById = async (id) => {
  const result = await pool.query(
    `DELETE FROM workouts WHERE id = $1 RETURNING id`,
    [id]
  );
  return result.rows[0] || null;
};

// ─── Complete Workout Status───────────────────────────────────────────────
export const completeWorkout = async (id) => {
  const result = await pool.query(
    `UPDATE workouts
     SET status      = 'Completed',
         updated_at  = NOW()
     WHERE id = $1
     RETURNING *`,
    [id]
  );
  return result.rows[0] || null;
};
