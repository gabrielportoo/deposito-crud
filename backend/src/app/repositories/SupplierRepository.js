const { pool } = require("../../config/database/connection");
module.exports = {
  async list() {
    const { rows } = await pool.query(
      "SELECT * FROM supplier ORDER BY name ASC"
    );
    return rows;
  },
  async create({ name, cnpj, phone, email }) {
    const { rows } = await pool.query(
      "INSERT INTO supplier (name, cnpj, phone, email) VALUES ($1,$2,$3,$4) RETURNING *",
      [name, cnpj || null, phone || null, email || null]
    );
    return rows[0];
  },
  async update(id, { name, cnpj, phone, email }) {
    const { rows } = await pool.query(
      "UPDATE supplier SET name=$1, cnpj=$2, phone=$3, email=$4 WHERE id=$5 RETURNING *",
      [name, cnpj || null, phone || null, email || null, id]
    );
    return rows[0];
  },
  async delete(id) {
    await pool.query("DELETE FROM supplier WHERE id=$1", [id]);
  },
};
