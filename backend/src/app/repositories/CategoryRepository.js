const { pool } = require("../../config/database/connection");
module.exports = {
  async list() {
    const { rows } = await pool.query(
      "SELECT * FROM category ORDER BY name ASC"
    );
    return rows;
  },
  async create({ name }) {
    const { rows } = await pool.query(
      "INSERT INTO category (name) VALUES ($1) RETURNING *",
      [name]
    );
    return rows[0];
  },
  async delete(id) {
    await pool.query("DELETE FROM category WHERE id=$1", [id]);
  },
};
