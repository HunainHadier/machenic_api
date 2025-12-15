import pool from "../config/db.js";

export const createReview = async (data) => {
  const { request_id, user_id, provider_id, rating, review } = data;

  const [result] = await pool.query(
    `INSERT INTO reviews (request_id, user_id, provider_id, rating, review)
     VALUES (?, ?, ?, ?, ?)`,
    [request_id, user_id, provider_id, rating, review]
  );

  return { id: result.insertId, ...data };
};

export const getProviderReviews = async (providerId) => {
  const [rows] = await pool.query(
    `SELECT r.*, u.name AS user_name
     FROM reviews r
     JOIN users u ON r.user_id = u.id
     WHERE r.provider_id = ?
     ORDER BY r.created_at DESC`,
    [providerId]
  );
  return rows;
};

export const getUserReviews = async (userId) => {
  const [rows] = await pool.query(
    `SELECT r.*, p.name AS provider_name
     FROM reviews r
     JOIN users p ON r.provider_id = p.id
     WHERE r.user_id = ?
     ORDER BY r.created_at DESC`,
    [userId]
  );
  return rows;
};
