const ProductRepository = require("../repositories/ProductRepository");

module.exports = {
  async index(req, res) {
    const { search, page, pageSize } = req.query;
    const data = await ProductRepository.list({ search, page, pageSize });
    res.json(data);
  },
  async store(req, res) {
    const product = await ProductRepository.create(req.body);
    res.status(201).json(product);
  },
  async show(req, res) {
    const p = await ProductRepository.findById(req.params.id);
    if (!p) return res.status(404).json({ error: "Not found" });
    res.json(p);
  },
  async update(req, res) {
    const p = await ProductRepository.update(req.params.id, req.body);
    if (!p) return res.status(404).json({ error: "Not found" });
    res.json(p);
  },
  async destroy(req, res) {
    await ProductRepository.delete(req.params.id);
    res.status(204).send();
  },
};
