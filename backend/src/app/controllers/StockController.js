const Repo = require("../repositories/StockRepository");
module.exports = {
  async store(req, res) {
    try {
      const result = await Repo.move({ ...req.body, user_id: req.user.id });
      res.status(201).json(result);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  },
};
