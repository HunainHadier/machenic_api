import pool from "../config/db.js";

// -----------------------
// Users
// -----------------------
export const insertUser = async (name, phone, role = "OWNER", avatar_url = null) => {
    const [result] = await pool.query(
        `INSERT INTO users (name, phone, role, avatar_url, status) 
         VALUES (?, ?, ?, ?, 'PENDING')`,
        [name, phone, role, avatar_url]
    );
    return result.insertId;
};

export const getUserByPhone = async (phone) => {
    const [rows] = await pool.query("SELECT * FROM users WHERE phone = ?", [phone]);
    return rows[0];
};

export const getUserById = async (id) => {
    const [rows] = await pool.query(
        `SELECT id, name, phone, role, avatar_url, status, created_at, updated_at
         FROM users
         WHERE id = ?`,
        [id]
    );
    if (!rows.length) return null;

    // Fetch addresses
    const [addresses] = await pool.query(
        "SELECT id, label, street, city, region, postal_code, country, lat, lng, is_default FROM addresses WHERE user_id = ?",
        [id]
    );

    return { ...rows[0], addresses };
};

export const updateUser = async (id, fields) => {
    const setFields = [];
    const values = [];

    for (const [key, value] of Object.entries(fields)) {
        setFields.push(`${key} = ?`);
        values.push(value);
    }

    values.push(id);
    const [result] = await pool.query(
        `UPDATE users SET ${setFields.join(", ")}, updated_at = NOW() WHERE id = ?`,
        values
    );
    return result.affectedRows;
};

export const getAllUsers = async () => {
    const [rows] = await pool.query(
        `SELECT id, name, phone, role, avatar_url, status, created_at, updated_at FROM users`
    );
    return rows;
};

// -----------------------
// Addresses
// -----------------------
export const insertAddress = async (user_id, address) => {
    const [result] = await pool.query(
        `INSERT INTO addresses 
         (user_id, label, street, city, region, postal_code, country, lat, lng, is_default)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            user_id,
            address.label || null,
            address.street || null,
            address.city || null,
            address.region || null,
            address.postal_code || null,
            address.country || null,
            address.lat || null,
            address.lng || null,
            address.is_default ? 1 : 0
        ]
    );
    return result.insertId;
};

// -----------------------
// OTPs
// -----------------------
export const insertOtp = async (user_id, otp, expires_at) => {
    const [result] = await pool.query(
        `INSERT INTO user_otps (user_id, otp, expires_at) VALUES (?, ?, ?)`,
        [user_id, otp, expires_at]
    );
    return result.insertId;
};

export const getOtp = async (user_id) => {
    const [rows] = await pool.query(
        `SELECT * FROM user_otps WHERE user_id = ? ORDER BY created_at DESC LIMIT 1`,
        [user_id]
    );
    return rows[0];
};

export const deleteOtp = async (user_id) => {
    await pool.query(`DELETE FROM user_otps WHERE user_id = ?`, [user_id]);
};

export const updateLastLogin = async (userId) => {
    await pool.query(`UPDATE users SET last_login_at = NOW() WHERE id = ?`, [userId]);
};
