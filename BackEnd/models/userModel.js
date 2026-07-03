import pool from '../config/db.js';

// ─── Create Table ─────────────────────────────────────────────────
export const createUserTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id          SERIAL PRIMARY KEY,
      email       VARCHAR(255)  UNIQUE NOT NULL,
      password    TEXT          NOT NULL,
      is_admin    BOOLEAN       DEFAULT FALSE,
      created_at  TIMESTAMP     DEFAULT NOW(),
      updated_at  TIMESTAMP     DEFAULT NOW()
    );
  `);
};

// ─── Find by ID ───────────────────────────────────────────────────
export const findById = async (id) => {
  const result = await pool.query(
    `SELECT * FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
};

// ─── Find by Email ────────────────────────────────────────────────
export const findByEmail = async (email) => {
  const result = await pool.query(
    `SELECT * FROM users WHERE LOWER(email) = LOWER($1)`,
    [email.trim()]
  );
  return result.rows[0] || null;
};

// ─── Find All ─────────────────────────────────────────────────────
export const findAll = async () => {
  const result = await pool.query(
    `SELECT id, email, is_admin, created_at
     FROM users ORDER BY created_at DESC`
  );
  return result.rows;
};

// ─── Create User ──────────────────────────────────────────────────
export const create = async ({ email, password }) => {
  const result = await pool.query(
    `INSERT INTO users (email, password)
     VALUES ($1, $2)
     RETURNING id, email, is_admin, created_at`,
    [email, password]
  );
  return result.rows[0];
};