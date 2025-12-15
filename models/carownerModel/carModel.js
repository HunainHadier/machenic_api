import pool from "../../config/db.js";

// ✅ Add a new car
export const addCar = async (userId, { make, model, year, plate }) => {
  const [result] = await pool.query(
    `INSERT INTO cars (user_id, make, model, year, plate, created_at, updated_at) 
     VALUES (?, ?, ?, ?, ?, NOW(), NOW())`,
    [userId, make, model, year, plate]
  );
  return result.insertId;
};

// ✅ Get all cars for a user
export const getCarsByUser = async (userId) => {
  const [rows] = await pool.query(
    `SELECT id, make, model, year, plate, created_at, updated_at 
     FROM cars WHERE user_id = ? ORDER BY created_at DESC`,
    [userId]
  );
  return rows;
};

// ✅ Get single car by id (with user check)
export const getCarById = async (id, userId) => {
  const [rows] = await pool.query(
    `SELECT id, make, model, year, plate, created_at, updated_at 
     FROM cars WHERE id = ? AND user_id = ?`,
    [id, userId]
  );
  return rows.length ? rows[0] : null;
};

// ✅ Update car
export const updateCar = async (id, userId, { make, model, year, plate }) => {
  const [result] = await pool.query(
    `UPDATE cars 
     SET make=?, model=?, year=?, plate=?, updated_at=NOW() 
     WHERE id=? AND user_id=?`,
    [make, model, year, plate, id, userId]
  );
  return result.affectedRows > 0;
};

// ✅ Delete car
export const deleteCar = async (id, userId) => {
  const [result] = await pool.query(
    `DELETE FROM cars WHERE id = ? AND user_id = ?`,
    [id, userId]
  );
  return result.affectedRows > 0;
};
