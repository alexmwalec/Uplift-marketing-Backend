import pool from "../config/db.js";

export const getAbout = async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM about_content LIMIT 1");
  res.json(rows[0]);
};
