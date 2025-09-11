const Repo = require("../repositories/CategoryRepository");
module.exports = {
  async index(_, res) {
    res.json(await Repo.list());
  },
  async store(req, res) {
    res.status(201).json(await Repo.create(req.body));
  },
  async destroy(req, res) {
    await Repo.delete(req.params.id);
    res.status(204).send();
  },
};
