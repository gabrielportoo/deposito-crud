import { useEffect, useState } from "react";
import styled from "styled-components";
import { Button } from "react-bootstrap";
import DeleteIcon from "../../assets/icons/delete.svg";
import {
  listCategories,
  createCategory,
  deleteCategory,
} from "../../services/api/MetaService";

const BORDER = "#e5e7eb";
const TEXT = "#111827";
const MUTED = "#6b7280";
const ROW_ALT = "#f8fafc";
const BRAND_BLUE = "#2563eb";

const Page = styled.div`
  padding: 24px;
  color: ${TEXT};
`;

const Title = styled.h2`
  margin: 0 0 16px;
  font-weight: 800;
`;

const Card = styled.div`
  border: 1px solid ${BORDER};
  border-radius: 12px;
  background: #fff;
  padding: 16px;
  margin-bottom: 18px;
  box-shadow: 0 2px 0 rgba(0, 0, 0, 0.03);
`;

const FormRow = styled.div`
  display: grid;
  gap: 10px;
  grid-template-columns: 1fr auto;
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Label = styled.label`
  font-size: 13px;
  color: ${MUTED};
  margin-bottom: 4px;
  display: inline-block;
`;

const Input = styled.input`
  border: 1px solid ${BORDER};
  border-radius: 8px;
  padding: 10px 12px;
  outline: none;
  &:focus {
    border-color: ${BRAND_BLUE};
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
  }
`;

const Help = styled.span`
  display: block;
  font-size: 12px;
  color: ${MUTED};
  margin-top: 4px;
`;

const TableWrap = styled.div`
  border: 1px solid ${BORDER};
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  text-align: left;
  padding: 12px 16px;
  color: ${MUTED};
  font-size: 12px;
  background: #fafafa;
  border-bottom: 1px solid ${BORDER};
`;

const Td = styled.td`
  padding: 12px 16px;
  border-bottom: 1px solid ${BORDER};
  font-size: 14px;
`;

const Tr = styled.tr`
  &:nth-child(odd) {
    background: ${ROW_ALT};
  }
`;

export default function Categories() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");

  async function load() {
    const { data } = await listCategories();
    setItems(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function save() {
    const n = name.trim();
    if (!n) return alert("Informe o nome da categoria.");
    try {
      await createCategory(n);
      setName("");
      await load();
    } catch (e) {
      if (e?.response?.status === 409) {
        alert("Categoria já existe.");
      } else {
        alert(e?.response?.data?.error || "Falha ao criar categoria");
      }
    }
  }

  async function del(id) {
    if (!confirm("Excluir esta categoria?")) return;
    try {
      await deleteCategory(id);
      await load();
    } catch (e) {
      console.error(e);
      alert(e?.response?.data?.error || "Falha ao excluir categoria");
    }
  }

  return (
    <Page>
      <Title>Categorias</Title>

      <Card>
        <div>
          <Label htmlFor="cat-name">Nome da categoria</Label>
          <FormRow>
            <Input
              id="cat-name"
              placeholder='Ex.: "Acabamento", "Elétrica", "Hidráulica"'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button variant="primary" onClick={save}>
              Criar
            </Button>
          </FormRow>
          <Help>
            Cadastre apenas o nome. As categorias ajudam a organizar os
            produtos.
          </Help>
        </div>
      </Card>

      <TableWrap>
        <Table>
          <thead>
            <tr>
              <Th style={{ width: 80 }}>ID</Th>
              <Th>Nome</Th>
              <Th style={{ textAlign: "right", width: 140 }}>Ações</Th>
            </tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <Tr key={c.id}>
                <Td>{c.id}</Td>
                <Td>{c.name}</Td>
                <Td style={{ textAlign: "right" }}>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => del(c.id)}
                    title="Deletar"
                    aria-label="Deletar"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 4,
                    }}
                  >
                    <img
                      src={DeleteIcon}
                      alt="Deletar"
                      style={{ width: 16, height: 16 }}
                    />
                  </Button>
                </Td>
              </Tr>
            ))}
            {items.length === 0 && (
              <Tr>
                <Td colSpan={3} style={{ color: MUTED }}>
                  Nenhuma categoria cadastrada.
                </Td>
              </Tr>
            )}
          </tbody>
        </Table>
      </TableWrap>
    </Page>
  );
}
