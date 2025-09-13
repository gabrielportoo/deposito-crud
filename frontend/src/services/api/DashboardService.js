import { api } from "./axios";

export function listProductsAll() {
  return api.get("/products", { params: { page: 1, pageSize: 1000 } });
}

export function listRecentMovements(limit = 10) {
  return api.get("/stock-movements", { params: { limit } });
}
