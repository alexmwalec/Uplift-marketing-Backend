import pool from "../config/db.js";

export const getServices = async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM services ORDER BY id");
  res.json(rows);
};
