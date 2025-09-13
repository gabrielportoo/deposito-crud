const Repo = require("../repositories/CategoryRepository");

module.exports = {
  async index(req, res) {
    const rows = await Repo.list();
    return res.json(rows);
  },

  async store(req, res) {
    try {
      const name = String(req.body?.name || "").trim();
      if (!name) return res.status(400).json({ error: "name is required" });

      // opcional: normalizar nome (evita categoria só com espaços ou múltiplos espaços)
      const normalized = name.replace(/\s+/g, " ");

      const created = await Repo.create({ name: normalized });
      return res.status(201).json(created);
    } catch (err) {
      // erro de unicidade no Postgres
      if (err && err.code === "23505") {
        return res.status(409).json({ error: "Category already exists" });
      }
      console.error(err);
      return res.status(500).json({ error: "Internal server error" });
    }
  },

  async destroy(req, res) {
    await Repo.delete(req.params.id);
    return res.status(204).send();
  },
};
