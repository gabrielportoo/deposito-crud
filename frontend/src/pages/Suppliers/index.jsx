import { useEffect, useState } from "react";
import styled from "styled-components";
import { Button } from "react-bootstrap";
import EditIcon from "../../assets/icons/edit.svg";
import DeleteIcon from "../../assets/icons/delete.svg";
import {
  listSuppliers,
  createSupplier,
  deleteSupplier,
  updateSupplier,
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
  width: 100%;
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

const Grid = styled.div`
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  @media (min-width: 960px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 10px;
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

const INITIAL = {
  name: "",
  cnpj: "",
  email: "",
  phone: "",
};

export default function Suppliers() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(INITIAL);
  const [editing, setEditing] = useState(null);

  async function load() {
    const { data } = await listSuppliers();
    setItems(Array.isArray(data) ? data : data?.items || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function save() {
    const payload = {
      ...form,
      cnpj: form.cnpj?.trim() || undefined,
      email: form.email?.trim() || undefined,
      phone: form.phone?.trim() || undefined,
    };

    if (!payload.name?.trim()) return alert("Informe o nome do fornecedor.");

    try {
      if (editing) {
        await updateSupplier(editing.id, payload);
      } else {
        await createSupplier(payload);
      }
      setForm(INITIAL);
      setEditing(null);
      await load();
    } catch (e) {
      console.error(e);
      alert(e?.response?.data?.error || "Erro ao salvar fornecedor");
    }
  }

  async function del(id) {
    if (!confirm("Excluir este fornecedor?")) return;
    try {
      await deleteSupplier(id);
      await load();
    } catch (e) {
      console.error(e);
      alert(e?.response?.data?.error || "Falha ao excluir fornecedor");
    }
  }

  function editSupplier(s) {
    setEditing(s);
    setForm({
      name: s.name || "",
      cnpj: s.cnpj || "",
      email: s.email || "",
      phone: s.phone || "",
    });
  }

  return (
    <Page>
      <Title>Fornecedores</Title>

      <Card>
        <Grid>
          <div>
            <Label>Nome</Label>
            <Input
              placeholder="Ex.: Fornec ABC Materiais"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Help>Obrigatório. Nome fantasia ou razão social.</Help>
          </div>

          <div>
            <Label>CNPJ</Label>
            <Input
              placeholder="00.000.000/0000-00"
              value={form.cnpj}
              onChange={(e) => setForm({ ...form, cnpj: e.target.value })}
            />
          </div>

          <div>
            <Label>E-mail</Label>
            <Input
              placeholder="contato@fornecedor.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div>
            <Label>Telefone</Label>
            <Input
              placeholder="(00) 00000-0000"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
        </Grid>

        <Actions>
          <Button variant="primary" onClick={save}>
            {editing ? "Salvar alterações" : "Criar"}
          </Button>
          {editing && (
            <Button
              variant="outline-secondary"
              onClick={() => {
                setEditing(null);
                setForm(INITIAL);
              }}
            >
              Cancelar
            </Button>
          )}
        </Actions>
      </Card>

      <TableWrap>
        <Table>
          <thead>
            <tr>
              <Th style={{ width: 80 }}>ID</Th>
              <Th>Nome</Th>
              <Th>CNPJ</Th>
              <Th>E-mail</Th>
              <Th>Telefone</Th>
              <Th style={{ textAlign: "right", width: 140 }}>Ações</Th>
            </tr>
          </thead>
          <tbody>
            {items.map((s) => (
              <Tr key={s.id}>
                <Td>{s.id}</Td>
                <Td>{s.name}</Td>
                <Td>{s.cnpj || "-"}</Td>
                <Td>{s.email || "-"}</Td>
                <Td>{s.phone || "-"}</Td>
                <Td style={{ textAlign: "right" }}>
                  <div style={{ display: "inline-flex", gap: 6 }}>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => editSupplier(s)}
                      title="Editar"
                      aria-label="Editar"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 4,
                      }}
                    >
                      <img
                        src={EditIcon}
                        alt="Editar"
                        style={{ width: 16, height: 16 }}
                      />
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => del(s.id)}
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
                  </div>
                </Td>
              </Tr>
            ))}
            {items.length === 0 && (
              <Tr>
                <Td colSpan={7} style={{ color: MUTED }}>
                  Nenhum fornecedor cadastrado.
                </Td>
              </Tr>
            )}
          </tbody>
        </Table>
      </TableWrap>
    </Page>
  );
}
