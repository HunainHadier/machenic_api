import pool from "../config/db.js";

// Register Provider
export const registerProvider = async (data) => {
  const { user_id, name, phone, address, services } = data;

  const [result] = await pool.query(
    `INSERT INTO providers (user_id, name, phone, address, services)
     VALUES (?, ?, ?, ?, ?)`,
    [user_id, name, phone, address, JSON.stringify(services)]
  );

  return { id: result.insertId, ...data, rating: 0, total_jobs: 0 };
};

// Get Provider by User ID
export const getProviderByUserId = async (userId) => {
  const [rows] = await pool.query(`SELECT * FROM providers WHERE user_id = ?`, [userId]);
  return rows[0];
};

// Update Provider
export const updateProvider = async (userId, data) => {
  const { name, phone, address, services } = data;

  await pool.query(
    `UPDATE providers SET name=?, phone=?, address=?, services=? WHERE user_id=?`,
    [name, phone, address, JSON.stringify(services), userId]
  );

  return getProviderByUserId(userId);
};

// Get Jobs Assigned to Provider
export const getProviderJobs = async (providerId) => {
  const [rows] = await pool.query(
    `SELECT * FROM service_requests WHERE provider_id = ? ORDER BY created_at DESC`,
    [providerId]
  );
  return rows;
};

// Update Job Status
export const updateJobStatus = async (jobId, status) => {
  await pool.query(
    `UPDATE service_requests SET status = ?, updated_at = NOW() WHERE id = ?`,
    [status, jobId]
  );
  return { id: jobId, status };
};
