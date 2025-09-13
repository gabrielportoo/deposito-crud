import styled from "styled-components";
import Logo from "../../../assets/logo-deposito.png";
import { NavLink, useNavigate } from "react-router-dom";

const BRAND_BLUE = "#2563eb"; // mesmo azul do login
const LIGHT_BLUE = "#60a5fa"; // hover clarinho para contraste
const SOFT_WHITE = "rgba(255,255,255,0.92)"; // texto branco suave

const Wrap = styled.header`
  height: 72px;
  background: ${BRAND_BLUE};
  color: ${SOFT_WHITE};
  display: flex;
  align-items: center;
  padding: 0 20px;
  position: sticky;
  top: 0;
  z-index: 10;
`;

const Brand = styled(NavLink)``;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 24px;
`;

const LinkItem = styled(NavLink)`
  padding: 8px 14px;
  border-radius: 8px;
  color: ${SOFT_WHITE};
  text-decoration: none; /* remove sublinhado */
  &.active {
    background: rgba(255, 255, 255, 0.12);
  }
  &:hover {
    background: rgba(255, 255, 255, 0.18);
  }
`;

const Spacer = styled.div`
  flex: 1;
`;

const Logout = styled.button`
  border: 0;
  border-radius: 8px;
  padding: 10px 14px;
  background: #1d4ed8;
  color: ${SOFT_WHITE};
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.06s ease, box-shadow 0.15s ease;
  box-shadow: 0 2px 0 rgba(0, 0, 0, 0.06);

  &:hover {
    background: ${LIGHT_BLUE};
  }
  &:active {
    transform: translateY(1px);
  }
`;

export default function Header() {
  const nav = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    nav("/login");
  }

  return (
    <Wrap>
      <Brand to="/">
        <img src={Logo} alt="Logo da marca" style={{ width: 30, height: 30 }} />
      </Brand>

      <Nav>
        <LinkItem to="/" end>
          Dashboard
        </LinkItem>
        <LinkItem to="/products">Produtos</LinkItem>
        <LinkItem to="/categories">Categorias</LinkItem>
        <LinkItem to="/suppliers">Fornecedores</LinkItem>
      </Nav>

      <Spacer />

      <Logout onClick={handleLogout}>Sair</Logout>
    </Wrap>
  );
}
