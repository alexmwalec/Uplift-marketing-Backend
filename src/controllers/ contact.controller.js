import pool from "../config/db.js";

export const submitContact = async (req, res) => {
  const { name, email, message } = req.body;

  await pool.query(
    "INSERT INTO contact_requests (name, email, message) VALUES ($1,$2,$3)",
    [name, email, message]
  );

  res.status(201).json({ message: "Request submitted successfully" });
};
