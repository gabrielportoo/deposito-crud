import { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import {
  listProductsAll,
  listRecentMovements,
} from "../../services/api/DashboardService";

// Cores (coerentes com o header/login)
const BRAND_BLUE = "#2563eb";
const SOFT_WHITE = "rgba(255,255,255,0.92)";
const CARD_BG = "#ffffff";
const CARD_TEXT = "#111827";
const MUTED = "#6b7280";
const OK = "#16a34a";
const WARN = "#f59e0b";
const DANGER = "#dc2626";
const ROW_ALT = "#f8fafc";

const Container = styled.div`
  padding: 24px;
`;

const Title = styled.h2`
  margin: 0 0 16px;
  font-weight: 700;
  color: ${CARD_TEXT};
`;

const Grid = styled.div`
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const Card = styled.div`
  background: ${CARD_BG};
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 0 rgba(0, 0, 0, 0.03);
`;

const CardLabel = styled.div`
  font-size: 13px;
  color: ${MUTED};
`;

const CardValue = styled.div`
  margin-top: 6px;
  font-size: 26px;
  font-weight: 800;
  color: ${CARD_TEXT};
`;

const Section = styled.section`
  margin-top: 22px;
  background: ${CARD_BG};
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
`;

const SectionHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid #e5e7eb;
  background: #f9fafb;
`;

const SectionTitle = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: ${CARD_TEXT};
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  text-align: left;
  padding: 12px 16px;
  font-size: 12px;
  color: ${MUTED};
  border-bottom: 1px solid #e5e7eb;
  background: #fafafa;
`;

const Td = styled.td`
  padding: 12px 16px;
  border-bottom: 1px solid #f1f5f9;
  font-size: 14px;
`;

const Tr = styled.tr`
  &:nth-child(odd) {
    background: ${ROW_ALT};
  }
`;

const Pill = styled.span`
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: ${SOFT_WHITE};
  background: ${({ type }) => (type === "IN" ? OK : DANGER)};
`;

const Badge = styled.span`
  display: inline-block;
  padding: 2px 8px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  color: ${SOFT_WHITE};
  background: ${({ tone }) =>
    tone === "danger" ? DANGER : tone === "warn" ? WARN : BRAND_BLUE};
`;

const Empty = styled.div`
  padding: 16px;
  color: ${MUTED};
`;

function currency(n) {
  const v = Number(n || 0);
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [prodData, setProdData] = useState({ items: [], total: 0 });
  const [moves, setMoves] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    let mounted = true;
    async function run() {
      setLoading(true);
      setErr("");
      try {
        const [pResp, mResp] = await Promise.allSettled([
          listProductsAll(),
          listRecentMovements(10),
        ]);

        if (pResp.status === "fulfilled") {
          setProdData(pResp.value.data);
        } else {
          setErr("Falha ao carregar produtos");
        }

        if (mResp.status === "fulfilled") {
          setMoves(mResp.value.data?.items || mResp.value.data || []);
        } // se falhar, só não mostra
      } finally {
        if (mounted) setLoading(false);
      }
    }
    run();
    return () => {
      mounted = false;
    };
  }, []);

  // KPIs derivados dos produtos
  const {
    totalProducts,
    lowStockCount,
    outOfStockCount,
    totalValue,
    lowStockItems,
  } = useMemo(() => {
    const items = prodData.items || [];
    const total = Number(prodData.total || items.length || 0);

    let low = 0;
    let zero = 0;
    let value = 0;
    const lowItems = [];

    for (const p of items) {
      const price = Number(p.base_price || 0);
      const qty = Number(p.stock_qty || 0);
      const min = Number(p.min_stock || 0);
      value += price * qty;
      if (qty <= 0) zero++;
      if (qty < min) {
        low++;
        lowItems.push(p);
      }
    }
    // mostra no máximo 8 na listagem
    return {
      totalProducts: total,
      lowStockCount: low,
      outOfStockCount: zero,
      totalValue: value,
      lowStockItems: lowItems.slice(0, 8),
    };
  }, [prodData]);

  return (
    <Container>
      <Title>Dashboard</Title>

      <Grid>
        <Card>
          <CardLabel>Total de produtos</CardLabel>
          <CardValue>{loading ? "…" : totalProducts}</CardValue>
        </Card>

        <Card>
          <CardLabel>Abaixo do mínimo</CardLabel>
          <CardValue>
            {!loading && lowStockCount > 0 ? (
              <Badge tone="warn">{lowStockCount}</Badge>
            ) : loading ? (
              "…"
            ) : (
              0
            )}
          </CardValue>
        </Card>

        <Card>
          <CardLabel>Sem estoque</CardLabel>
          <CardValue>
            {!loading && outOfStockCount > 0 ? (
              <Badge tone="danger">{outOfStockCount}</Badge>
            ) : loading ? (
              "…"
            ) : (
              0
            )}
          </CardValue>
        </Card>

        <Card>
          <CardLabel>Valor total em estoque</CardLabel>
          <CardValue>{loading ? "…" : currency(totalValue)}</CardValue>
        </Card>
      </Grid>

      {/* Movimentações recentes */}
      <Section>
        <SectionHead>
          <SectionTitle>Movimentações recentes</SectionTitle>
        </SectionHead>
        {moves && moves.length > 0 ? (
          <Table>
            <thead>
              <tr>
                <Th>Data</Th>
                <Th>Produto</Th>
                <Th>Tipo</Th>
                <Th>Qtd.</Th>
                <Th>Observação</Th>
              </tr>
            </thead>
            <tbody>
              {moves.map((m) => (
                <Tr key={m.id}>
                  <Td>
                    {new Date(m.created_at || Date.now()).toLocaleString(
                      "pt-BR"
                    )}
                  </Td>
                  <Td>{m.product_name || m.product?.name || m.product_id}</Td>
                  <Td>
                    <Pill type={m.movement_type}>{m.movement_type}</Pill>
                  </Td>
                  <Td>{Number(m.quantity)}</Td>
                  <Td>{m.note || "-"}</Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <Empty>Sem movimentações para exibir.</Empty>
        )}
      </Section>

      {/* Produtos em alerta */}
      <Section>
        <SectionHead>
          <SectionTitle>Produtos em alerta (estoque &lt; mínimo)</SectionTitle>
        </SectionHead>
        {lowStockItems.length > 0 ? (
          <Table>
            <thead>
              <tr>
                <Th>Produto</Th>
                <Th>Estoque</Th>
                <Th>Mínimo</Th>
                <Th>Categoria</Th>
                <Th>Fornecedor</Th>
              </tr>
            </thead>
            <tbody>
              {lowStockItems.map((p) => (
                <Tr key={p.id}>
                  <Td>{p.name}</Td>
                  <Td>
                    <Badge tone="danger">{p.stock_qty}</Badge>
                  </Td>
                  <Td>{p.min_stock}</Td>
                  <Td>
                    {p.category_name ||
                      p.category?.name ||
                      p.category_id ||
                      "-"}
                  </Td>
                  <Td>
                    {p.supplier_name ||
                      p.supplier?.name ||
                      p.supplier_id ||
                      "-"}
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <Empty>Nenhum produto abaixo do mínimo</Empty>
        )}
      </Section>

      {err && (
        <Empty
          style={{ color: DANGER, border: "1px solid #fecaca", marginTop: 16 }}
        >
          {err}
        </Empty>
      )}
    </Container>
  );
}
