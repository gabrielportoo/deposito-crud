const { pool } = require("../../config/database/connection");
const Category = require("../model/Category");

module.exports = {
  async list() {
    const { rows } = await pool.query(
      "SELECT * FROM category ORDER BY name ASC"
    );
    return rows.map((r) => new Category(r));
  },

  async findByName(name) {
    const { rows } = await pool.query(
      "SELECT * FROM category WHERE lower(name) = lower($1) LIMIT 1",
      [name]
    );
    return rows[0] ? new Category(rows[0]) : null;
  },

  async create({ name }) {
    // evita round-trip de erro 23505
    const exists = await this.findByName(name);
    if (exists) {
      const err = new Error("duplicate");
      err.code = "23505";
      throw err;
    }

    const { rows } = await pool.query(
      "INSERT INTO category (name) VALUES ($1) RETURNING *",
      [name]
    );
    return new Category(rows[0]);
  },

  async delete(id) {
    await pool.query("DELETE FROM category WHERE id = $1", [id]);
  },
};
