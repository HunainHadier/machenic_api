import pool from "../../config/db.js";

// Add new service
export const createService = async (data) => {
  const { provider_id, name, description, price, duration, category_id } = data;
  const [result] = await pool.query(
    `INSERT INTO service_requests 
      (provider_id, name, description, price, duration, category_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [provider_id, name, description, price, duration, category_id]
  );
  return { id: result.insertId, ...data };
};

// Get all services of mechanic
export const getServicesByProvider = async (providerId) => {
  const [rows] = await pool.query(
    "SELECT * FROM service_requests WHERE provider_id = ? ORDER BY created_at DESC",
    [providerId]
  );
  return rows;
};

// Update service
export const updateService = async (id, providerId, data) => {
  const { name, description, price, duration, category_id } = data;
  await pool.query(
    `UPDATE service_requests 
     SET name=?, description=?, price=?, duration=?, category_id=? 
     WHERE id=? AND provider_id=?`,
    [name, description, price, duration, category_id, id, providerId]
  );
  return { id, ...data };
};

// Delete service
export const deleteService = async (id, providerId) => {
  await pool.query(
    "DELETE FROM service_requests WHERE id=? AND provider_id=?",
    [id, providerId]
  );
  return { id };
};
