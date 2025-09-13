const { pool } = require("../../config/database/connection");
const Product = require("../model/Product");

module.exports = {
  async list({ search = "", page = 1, pageSize = 10 }) {
    const offset = (Number(page) - 1) * Number(pageSize);
    const raw = (search ?? "").trim();
    const hasSearch = raw !== "";

    // termo com curingas para ILIKE
    const term = `%${raw}%`;

    const where = hasSearch ? "WHERE (p.name ILIKE $1 OR p.sku ILIKE $1)" : "";

    // quando há busca: $1 = term, $2 = limit, $3 = offset
    // sem busca:       $1 = limit, $2 = offset
    const params = hasSearch ? [term, pageSize, offset] : [pageSize, offset];

    const sqlList = `
    SELECT p.*, c.name AS category_name, s.name AS supplier_name
    FROM product p
    LEFT JOIN category c ON c.id = p.category_id
    LEFT JOIN supplier s ON s.id = p.supplier_id
    ${where}
    ORDER BY p.created_at DESC
    LIMIT $${hasSearch ? 2 : 1} OFFSET $${hasSearch ? 3 : 2};
  `;

    const sqlCount = `
    SELECT COUNT(*) FROM product p
    ${hasSearch ? "WHERE (p.name ILIKE $1 OR p.sku ILIKE $1)" : ""};
  `;

    const [list, count] = await Promise.all([
      pool.query(sqlList, params),
      pool.query(sqlCount, hasSearch ? [term] : []),
    ]);

    return {
      items: list.rows.map((r) => new Product(r)),
      total: Number(count.rows[0].count),
    };
  },

  async findById(id) {
    const { rows } = await pool.query("SELECT * FROM product WHERE id=$1", [
      id,
    ]);
    return rows[0] ? new Product(rows[0]) : null;
  },

  async create(data) {
    const q = `
      INSERT INTO product (name, sku, unit, base_price, stock_qty, min_stock, category_id, supplier_id)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *;
    `;
    const params = [
      data.name,
      data.sku,
      data.unit,
      data.base_price,
      data.stock_qty || 0,
      data.min_stock || 0,
      data.category_id || null,
      data.supplier_id || null,
    ];
    const { rows } = await pool.query(q, params);
    return new Product(rows[0]);
  },

  async update(id, data) {
    const q = `
      UPDATE product SET name=$1, sku=$2, unit=$3, base_price=$4, stock_qty=$5, min_stock=$6, category_id=$7, supplier_id=$8
      WHERE id=$9 RETURNING *;
    `;
    const params = [
      data.name,
      data.sku,
      data.unit,
      data.base_price,
      data.stock_qty,
      data.min_stock,
      data.category_id || null,
      data.supplier_id || null,
      id,
    ];
    const { rows } = await pool.query(q, params);
    return rows[0] ? new Product(rows[0]) : null;
  },

  async delete(id) {
    await pool.query("DELETE FROM product WHERE id=$1", [id]);
  },
};
