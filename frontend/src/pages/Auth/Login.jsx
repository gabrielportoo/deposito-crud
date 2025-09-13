import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { login } from "../../services/api/AuthService";
import depo from "../../assets/deposito.png";

// ---------- styled ----------
const Wrapper = styled.div`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr;
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ImageSide = styled.div`
  display: none;
  position: relative;
  @media (min-width: 768px) {
    display: block;
  }
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.2); /* leve overlay para contraste */
  }
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const FormSide = styled.div`
  display: grid;
  place-items: center;
  padding: 24px;
`;

const Card = styled.div`
  width: 100%;
  max-width: 420px;
`;

const Brand = styled.h1`
  color: #2563eb; /* azul */
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  font-weight: 800;
  font-size: 40px;
  letter-spacing: 0.2px;
  margin: 0;
  padding-bottom: 10px;
`;

const Subtitle = styled.h2`
  margin: 6px 0 18px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  font-size: 24px;
  font-weight: 600;
  color: #111827;
`;

const Form = styled.form`
  display: grid;
  gap: 12px;
`;

const Input = styled.input`
  width: 100%;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 10px 12px;
  color: #111827;
  background: #fff;
  outline: none;
  transition: 0.15s ease;
  ::placeholder {
    color: #9ca3af;
  }
  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
  }
`;

const Button = styled.button`
  width: 100%;
  border: 0;
  border-radius: 8px;
  padding: 12px 14px;
  background: #2563eb; /* azul */
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.06s ease;
  &:hover {
    background: #1d4ed8;
  }
  &:active {
    transform: translateY(1px);
  }
`;

const ErrorMsg = styled.div`
  color: #dc2626;
  font-size: 14px;
`;
// ---------- /styled ----------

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
    <Wrapper>
      {/* metade esquerda: imagem do depósito (troque a URL quando quiser) */}
      <ImageSide>
        <img src={depo} alt="Imagem de um depósito" />
      </ImageSide>

      {/* metade direita: formulário */}
      <FormSide>
        <Card>
          <Brand>Depósito Barra</Brand>
          <Subtitle>Entrar</Subtitle>

          <Form onSubmit={onSubmit}>
            <Input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
            <Input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            {err && <ErrorMsg>{err}</ErrorMsg>}
            <Button type="submit">Login</Button>
          </Form>
        </Card>
      </FormSide>
    </Wrapper>
  );
}
