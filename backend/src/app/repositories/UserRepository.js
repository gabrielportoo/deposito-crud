const { pool } = require("../../config/database/connection");
module.exports = {
  async findByEmail(email) {
    const { rows } = await pool.query(
      "SELECT * FROM app_user WHERE email=$1 LIMIT 1",
      [email]
    );
    return rows[0] || null;
  },
  async create({ name, email, password_hash }) {
    const { rows } = await pool.query(
      "INSERT INTO app_user (name, email, password_hash) VALUES ($1,$2,$3) RETURNING id,name,email",
      [name, email, password_hash]
    );
    return rows[0];
  },
};
