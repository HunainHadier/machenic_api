import pool from "../config/db.js";

export const createQuote = async (data) => {
  const { request_id, provider_id, price, parts_cost, labor_cost, tax, message } = data;
  const [result] = await pool.query(
    `INSERT INTO quotes (request_id, provider_id, price, parts_cost, labor_cost, tax, message)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [request_id, provider_id, price, parts_cost, labor_cost, tax, message]
  );
  return { id: result.insertId, ...data, status: "pending" };
};

export const getQuotesByRequest = async (requestId) => {
  const [rows] = await pool.query("SELECT * FROM quotes WHERE request_id = ?", [requestId]);
  return rows;
};

export const updateQuoteStatus = async (quoteId, status) => {
  await pool.query("UPDATE quotes SET status = ? WHERE id = ?", [status, quoteId]);
  return { id: quoteId, status };
};
