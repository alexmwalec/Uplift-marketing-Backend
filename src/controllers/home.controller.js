import pool from "../config/db.js";

export const getHome = async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM home_content LIMIT 1");
  res.json(rows[0]);
};
