const Repo = require("../repositories/SupplierRepository");
module.exports = {
  async index(_, res) {
    res.json(await Repo.list());
  },
  async store(req, res) {
    res.status(201).json(await Repo.create(req.body));
  },
  async update(req, res) {
    const s = await Repo.update(req.params.id, req.body);
    if (!s) return res.status(404).json({ error: "Not found" });
    res.json(s);
  },
  async destroy(req, res) {
    await Repo.delete(req.params.id);
    res.status(204).send();
  },
};
