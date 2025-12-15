import pool from "../../config/db.js";

// Get all main categories (parent_id IS NULL)
export const getCategories = async () => {
  const [rows] = await pool.query(
    "SELECT id, name, slug, created_at, updated_at FROM service_categories WHERE parent_id IS NULL AND deleted_at IS NULL ORDER BY name ASC"
  );
  return rows;
};

// Get sub-services (service_items) by category ID
export const getSubServicesByCategoryId = async (categoryId) => {
  const [rows] = await pool.query(
    `SELECT si.id, si.title, si.code, si.description, si.pricing_type, si.price_min, si.price_max, si.duration_minutes
     FROM service_items si
     WHERE si.category_id = ? AND si.deleted_at IS NULL
     ORDER BY si.title ASC`,
    [categoryId]
  );
  return rows;
};

// Count services in a category
export const getServiceCountByCategoryId = async (categoryId) => {
  const [rows] = await pool.query(
    "SELECT COUNT(id) AS service_count FROM service_items WHERE category_id = ? AND deleted_at IS NULL",
    [categoryId]
  );
  return rows[0];
};

// Admin - add category
export const addCategory = async (data) => {
  const { name, slug } = data;
  const [result] = await pool.query(
    "INSERT INTO service_categories (name, slug, created_at, updated_at) VALUES (?, ?, NOW(), NOW())",
    [name, slug]
  );
  return { id: result.insertId, name, slug };
};

// Admin - update category
export const updateCategory = async (id, data) => {
  const { name, slug } = data;
  await pool.query(
    "UPDATE service_categories SET name = ?, slug = ?, updated_at = NOW() WHERE id = ?",
    [name, slug, id]
  );
  return { id, name, slug };
};

// Admin - add service
export const addService = async (data) => {
  const { provider_id, category_id, code, title, description, pricing_type, price_min, price_max, duration_minutes } = data;
  const [result] = await pool.query(
    `INSERT INTO service_items
      (provider_id, category_id, code, title, description, pricing_type, price_min, price_max, duration_minutes, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
    [provider_id || null, category_id, code, title, description, pricing_type, price_min, price_max, duration_minutes]
  );
  return { id: result.insertId, provider_id, category_id, code, title };
};

// Admin - update service
export const updateService = async (id, data) => {
  const { code, title, description, pricing_type, price_min, price_max, duration_minutes } = data;
  await pool.query(
    `UPDATE service_items
     SET code = ?, title = ?, description = ?, pricing_type = ?, price_min = ?, price_max = ?, duration_minutes = ?, updated_at = NOW()
     WHERE id = ?`,
    [code, title, description, pricing_type, price_min, price_max, duration_minutes, id]
  );
  return { id, code, title };
};
