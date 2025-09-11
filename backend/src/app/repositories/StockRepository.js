const { pool } = require("../../config/database/connection");

module.exports = {
  async move({ product_id, movement_type, quantity, note, user_id }) {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const delta =
        movement_type === "IN" ? Number(quantity) : -Number(quantity);
      const up = await client.query(
        "UPDATE product SET stock_qty = stock_qty + $1 WHERE id=$2 RETURNING *",
        [delta, product_id]
      );
      if (!up.rows[0]) throw new Error("Produto não encontrado");

      const ins = await client.query(
        "INSERT INTO stock_movement (product_id, movement_type, quantity, note, created_by) VALUES ($1,$2,$3,$4,$5) RETURNING *",
        [product_id, movement_type, quantity, note || null, user_id]
      );

      await client.query("COMMIT");
      return { movement: ins.rows[0], product: up.rows[0] };
    } catch (e) {
      await client.query("ROLLBACK");
      throw e;
    } finally {
      client.release();
    }
  },
};
