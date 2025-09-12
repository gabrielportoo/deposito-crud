import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../services/api/AuthService";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const { data } = await login(email, password);
      localStorage.setItem("token", data.token);
      nav("/");
    } catch (error) {
      const msg =
        error?.response?.data?.error ||
        error?.message ||
        "Credenciais inválidas";
      setErr(msg);
    }
  }

  return (
    <div style={{ display: "grid", placeItems: "center", height: "100vh" }}>
      <form
        onSubmit={onSubmit}
        style={{ display: "grid", gap: 12, width: 320 }}
      >
        <h2>Entrar</h2>
        <input
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {err && <small style={{ color: "tomato" }}>{err}</small>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
