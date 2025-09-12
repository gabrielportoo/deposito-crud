import { useEffect, useState } from "react";
import { listProducts } from "../../services/api/ProductService";

export default function Dashboard() {
  const [low, setLow] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await listProducts({ pageSize: 100 });
      setLow(
        data.items.filter((p) => Number(p.stock_qty) < Number(p.min_stock))
      );
    })();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h2>Estoque abaixo do mínimo</h2>
      <ul>
        {low.map((p) => (
          <li key={p.id}>
            {p.name} — {p.stock_qty} {p.unit} / mín {p.min_stock}
          </li>
        ))}
      </ul>
    </div>
  );
}
