const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Users = require("../repositories/UserRepository");

module.exports = {
  async register(req, res) {
    const { name, email, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    try {
      const user = await Users.create({ name, email, password_hash: hash });
      res.status(201).json(user);
    } catch (e) {
      res.status(400).json({ error: "Email já existe?" });
    }
  },
  async login(req, res) {
    const { email, password } = req.body;
    const user = await Users.findByEmail(email);
    if (!user) return res.status(401).json({ error: "Credenciais inválidas" });
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "Credenciais inválidas" });
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
  },
};
