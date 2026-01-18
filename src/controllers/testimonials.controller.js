import pool from "../config/db.js";

export const getTestimonials = async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM testimonials");
  res.json(rows);
};
