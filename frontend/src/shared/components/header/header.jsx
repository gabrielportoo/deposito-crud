import { Link, useNavigate } from "react-router-dom";
export default function Header() {
  const nav = useNavigate();
  function logout() {
    localStorage.removeItem("token");
    nav("/login");
  }
  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        padding: 12,
        borderBottom: "1px solid #333",
      }}
    >
      <Link to="/">Dashboard</Link>
      <Link to="/products">Produtos</Link>
      <button onClick={logout} style={{ marginLeft: "auto" }}>
        Sair
      </button>
    </div>
  );
}
