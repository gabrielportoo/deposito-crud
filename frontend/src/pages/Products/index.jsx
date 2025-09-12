import { useEffect, useState, useCallback } from "react";
import {
  listProducts,
  createProduct,
  updateProduct,
  removeProduct,
  moveStock,
} from "../../services/api/ProductService";
import { listCategories, listSuppliers } from "../../services/api/MetaService";

export default function Products() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0); // agora vamos usar na UI
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    unit: "un",
    base_price: 0,
    stock_qty: 0,
    min_stock: 0,
  });
  const [cats, setCats] = useState([]);
  const [sups, setSups] = useState([]);

  const load = useCallback(async () => {
    const { data } = await listProducts({ page, pageSize: 10, search });
    setItems(data.items);
    setTotal(data.total);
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
    if (form.id) {
      await updateProduct(form.id, form);
    } else {
      await createProduct(form);
    }
    setForm({ unit: "un", base_price: 0, stock_qty: 0, min_stock: 0 });
    load();
  }

  async function del(id) {
    if (confirm("Excluir?")) {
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
    <div style={{ padding: 24 }}>
      <h2>Produtos</h2>

      <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
        <input
          placeholder="buscar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          onClick={() =>
            setForm({ unit: "un", base_price: 0, stock_qty: 0, min_stock: 0 })
          }
        >
          Novo
        </button>
      </div>

      {/* form */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 8,
          marginBottom: 16,
        }}
      >
        <input
          placeholder="Nome"
          value={form.name || ""}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="SKU"
          value={form.sku || ""}
          onChange={(e) => setForm({ ...form, sku: e.target.value })}
        />
        <input
          placeholder="Unidade (un/kg/m2)"
          value={form.unit || "un"}
          onChange={(e) => setForm({ ...form, unit: e.target.value })}
        />
        <input
          type="number"
          placeholder="Preço"
          value={form.base_price}
          onChange={(e) => setForm({ ...form, base_price: e.target.value })}
        />
        <input
          type="number"
          placeholder="Estoque"
          value={form.stock_qty}
          onChange={(e) => setForm({ ...form, stock_qty: e.target.value })}
        />
        <input
          type="number"
          placeholder="Mínimo"
          value={form.min_stock}
          onChange={(e) => setForm({ ...form, min_stock: e.target.value })}
        />
        <select
          value={form.category_id || ""}
          onChange={(e) =>
            setForm({ ...form, category_id: e.target.value || null })
          }
        >
          <option value="">Categoria</option>
          {cats.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={form.supplier_id || ""}
          onChange={(e) =>
            setForm({ ...form, supplier_id: e.target.value || null })
          }
        >
          <option value="">Fornecedor</option>
          {sups.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <button onClick={save}>{form.id ? "Salvar" : "Criar"}</button>
      </div>

      {/* tabela */}
      <table width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>Nome</th>
            <th>SKU</th>
            <th>Un</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Mín</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr
              key={p.id}
              style={{
                background:
                  Number(p.stock_qty) < Number(p.min_stock)
                    ? "#ffefef"
                    : "transparent",
              }}
            >
              <td>{p.name}</td>
              <td>{p.sku}</td>
              <td>{p.unit}</td>
              <td>R$ {Number(p.base_price).toFixed(2)}</td>
              <td>{p.stock_qty}</td>
              <td>{p.min_stock}</td>
              <td style={{ display: "flex", gap: 6 }}>
                <button onClick={() => setForm(p)}>Editar</button>
                <button onClick={() => stock(p.id, "IN")}>Entrada</button>
                <button onClick={() => stock(p.id, "OUT")}>Saída</button>
                <button onClick={() => del(p.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* paginação + info de total */}
      <div
        style={{
          marginTop: 12,
          display: "flex",
          gap: 12,
          alignItems: "center",
        }}
      >
        <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
          Anterior
        </button>
        <span>Página {page}</span>
        <button
          disabled={items.length === 0 || items.length < 10}
          onClick={() => setPage((p) => p + 1)}
        >
          Próxima
        </button>
        <span style={{ marginLeft: "auto", opacity: 0.7 }}>Total: {total}</span>
      </div>
    </div>
  );
}
