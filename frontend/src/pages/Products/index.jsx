import { useEffect, useState, useCallback } from "react";
import styled from "styled-components";
import { Button } from "react-bootstrap";
import EditIcon from "../../assets/icons/edit.svg";
import DeleteIcon from "../../assets/icons/delete.svg";
import EnterIcon from "../../assets/icons/enter.svg";
import ExitIcon from "../../assets/icons/exit.svg";
import NextIcon from "../../assets/icons/next.svg";
import PreviousIcon from "../../assets/icons/previous.svg";
import {
  listProducts,
  createProduct,
  updateProduct,
  removeProduct,
  moveStock,
} from "../../services/api/ProductService";
import { listCategories, listSuppliers } from "../../services/api/MetaService";

// ---- cores base (coerentes com header/login)
const BRAND_BLUE = "#2563eb";
const BORDER = "#e5e7eb";
const TEXT = "#111827";
const MUTED = "#6b7280";
const ROW_ALT = "#f8fafc";

const Page = styled.div`
  padding: 24px;
  color: ${TEXT};
`;

const Title = styled.h2`
  margin: 0 0 16px;
  font-weight: 800;
`;

const TopBar = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 12px;
`;

const Search = styled.input`
  flex: 1;
  border: 1px solid ${BORDER};
  border-radius: 8px;
  padding: 10px 12px;
  outline: none;
  &:focus {
    border-color: ${BRAND_BLUE};
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
  }
`;

const Card = styled.div`
  border: 1px solid ${BORDER};
  border-radius: 12px;
  background: #fff;
  padding: 16px;
  margin-bottom: 18px;
  box-shadow: 0 2px 0 rgba(0, 0, 0, 0.03);
`;

const FormGrid = styled.div`
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  @media (min-width: 900px) {
    grid-template-columns: 1.2fr 0.9fr 0.7fr 0.8fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 13px;
  color: ${MUTED};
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

const Select = styled.select`
  border: 1px solid ${BORDER};
  border-radius: 8px;
  padding: 10px 12px;
  outline: none;
  background: #fff;
  &:focus {
    border-color: ${BRAND_BLUE};
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
  }
`;

const Help = styled.span`
  font-size: 12px;
  color: ${MUTED};
`;

const Actions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 6px;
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

function currency(n) {
  const v = Number(n || 0);
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const INITIAL_FORM = {
  name: "",
  sku: "",
  unit: "un",
  base_price: 0,
  stock_qty: 0,
  min_stock: 0,
  category_id: "",
  supplier_id: "",
};

export default function Products() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState(INITIAL_FORM);

  const [cats, setCats] = useState([]);
  const [sups, setSups] = useState([]);

  const load = useCallback(async () => {
    const { data } = await listProducts({ page, pageSize: 10, search });
    setItems(data.items);
  }, [page, search]);

  useEffect(() => {
    load();
  }, [page, search, load]);

  useEffect(() => {
    (async () => {
      const [c, s] = await Promise.all([listCategories(), listSuppliers()]);
      setCats(c.data);
      setSups(s.data);
    })();
  }, []);

  async function save() {
    // validação simples
    if (!form.name?.trim() || !form.sku?.trim() || !form.category_id) {
      alert("Preencha Nome, SKU e Categoria.");
      return;
    }

    // normalização/parse
    const payload = {
      name: form.name.trim(),
      sku: form.sku.trim(),
      unit: (form.unit || "un").trim(),
      base_price: Number(form.base_price) || 0,
      stock_qty: Number(form.stock_qty) || 0,
      min_stock: Number(form.min_stock) || 0,
      category_id: form.category_id ? Number(form.category_id) : null,
      supplier_id: form.supplier_id ? Number(form.supplier_id) : null,
    };

    try {
      if (form.id) {
        await updateProduct(form.id, payload);
        alert("Produto atualizado!");
      } else {
        await createProduct(payload);
        alert("Produto criado!");
      }
      setForm(INITIAL_FORM); // limpa o formulário
      await load(); // recarrega a lista
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.error || "Falha ao salvar o produto");
    }
  }

  async function del(id) {
    if (confirm("Excluir este produto?")) {
      await removeProduct(id);
      load();
    }
  }

  async function stock(id, type) {
    const q = Number(
      prompt(`Quantidade para ${type === "IN" ? "entrada" : "saída"}:`)
    );
    if (!q) return;
    await moveStock({ product_id: id, movement_type: type, quantity: q });
    load();
  }

  return (
    <Page>
      <Title>Buscar produtos</Title>

      {/* barra de busca e novo */}
      <TopBar>
        <Search
          placeholder="Buscar por nome ou SKU"
          value={search}
          onChange={(e) => setSearch(e.target.value.trimStart())}
        />
      </TopBar>

      {/* formulário */}
      <Title>Criar produto</Title>
      <Card>
        <FormGrid>
          <Field>
            <Label>Nome do produto</Label>
            <Input
              placeholder="Ex.: Cimento CP-II 50kg"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Help>Use nomes claros para facilitar a busca.</Help>
          </Field>

          <Field>
            <Label>SKU (código)</Label>
            <Input
              placeholder="Ex.: CIM-001"
              value={form.sku}
              onChange={(e) => setForm({ ...form, sku: e.target.value })}
            />
            <Help>Identificador único usado em etiquetas e notas.</Help>
          </Field>

          <Field>
            <Label>Unidade</Label>
            <Input
              placeholder='Ex.: "un", "kg", "m²"'
              value={form.unit}
              onChange={(e) => setForm({ ...form, unit: e.target.value })}
            />
            <Help>Medida principal do item.</Help>
          </Field>

          <Field>
            <Label>Preço base</Label>
            <Input
              type="number"
              step="0.01"
              placeholder="Ex.: 32.90"
              value={form.base_price}
              onChange={(e) =>
                setForm({ ...form, base_price: Number(e.target.value) })
              }
            />
            <Help>Valor unitário (R$). Ex.: 0–99999.99</Help>
          </Field>

          <Field>
            <Label>Estoque inicial</Label>
            <Input
              type="number"
              placeholder="Ex.: 0"
              value={form.stock_qty}
              onChange={(e) =>
                setForm({ ...form, stock_qty: Number(e.target.value) })
              }
            />
            <Help>Quantidade atual do item (0–100000).</Help>
          </Field>

          <Field>
            <Label>Estoque mínimo</Label>
            <Input
              type="number"
              placeholder="Ex.: 10"
              value={form.min_stock}
              onChange={(e) =>
                setForm({ ...form, min_stock: Number(e.target.value) })
              }
            />
            <Help>Quantidade mínima do estoque.</Help>
          </Field>

          <Field>
            <Label>Categoria</Label>
            <Select
              value={form.category_id || ""}
              onChange={(e) =>
                setForm({ ...form, category_id: e.target.value || "" })
              }
            >
              <option value="">Selecione…</option>
              {cats.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
            <Help>Obrigatório.</Help>
          </Field>

          <Field>
            <Label>Fornecedor</Label>
            <Select
              value={form.supplier_id || ""}
              onChange={(e) =>
                setForm({ ...form, supplier_id: e.target.value || "" })
              }
            >
              <option value="">Selecione…</option>
              {sups.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </Select>
            <Help>Opcional (recomendado para controle de compras).</Help>
          </Field>
        </FormGrid>

        <Actions>
          <Button variant="primary" onClick={save}>
            {form.id ? "Salvar alterações" : "Criar"}
          </Button>
          {form.id && (
            <Button
              variant="outline-secondary"
              onClick={() =>
                setForm({
                  name: "",
                  sku: "",
                  unit: "un",
                  base_price: 0,
                  stock_qty: 0,
                  min_stock: 0,
                  category_id: "",
                  supplier_id: "",
                })
              }
            >
              Cancelar
            </Button>
          )}
        </Actions>
      </Card>

      {/* tabela */}
      <TableWrap>
        <Table>
          <thead>
            <tr>
              <Th>Nome</Th>
              <Th>SKU</Th>
              <Th>Un</Th>
              <Th>Preço</Th>
              <Th>Estoque</Th>
              <Th>Mín</Th>
              <Th style={{ textAlign: "right" }}>Ações</Th>
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <Tr key={p.id}>
                <Td>{p.name}</Td>
                <Td>{p.sku}</Td>
                <Td>{p.unit}</Td>
                <Td>{currency(p.base_price)}</Td>
                <Td>{p.stock_qty}</Td>
                <Td>{p.min_stock}</Td>
                <Td style={{ textAlign: "right" }}>
                  <div style={{ display: "inline-flex", gap: 6 }}>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => setForm(p)}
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
                      variant="success"
                      onClick={() => stock(p.id, "IN")}
                      title="Entrada"
                      aria-label="Entrada"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 4,
                      }}
                    >
                      <img
                        src={EnterIcon}
                        alt="Entrada"
                        style={{ width: 16, height: 16 }}
                      />
                    </Button>
                    <Button
                      size="sm"
                      variant="warning"
                      onClick={() => stock(p.id, "OUT")}
                      title="Saida"
                      aria-label="Saida"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 4,
                      }}
                    >
                      <img
                        src={ExitIcon}
                        alt="Saida"
                        style={{ width: 16, height: 16 }}
                      />
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => del(p.id)}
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
          </tbody>
        </Table>
      </TableWrap>

      {/* paginação simples */}
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <Button
          variant="outline-secondary"
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          title="Anterior"
          aria-label="Anterior"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
          }}
        >
          <img
            src={PreviousIcon}
            alt="Anterior"
            style={{ width: 16, height: 16 }}
          />
        </Button>
        <div style={{ alignSelf: "center", color: MUTED }}>Página {page}</div>
        <Button
          variant="outline-secondary"
          disabled={items.length < 10}
          onClick={() => setPage((p) => p + 1)}
          title="Proxima"
          aria-label="Proxima"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
          }}
        >
          <img src={NextIcon} alt="Próxima" style={{ width: 16, height: 16 }} />
        </Button>
      </div>
    </Page>
  );
}
