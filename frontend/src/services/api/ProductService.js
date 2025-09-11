import api from "./axios";
export const listProducts = (params) => api.get("/products", { params });
export const createProduct = (data) => api.post("/products", data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const removeProduct = (id) => api.delete(`/products/${id}`);
export const moveStock = (data) => api.post("/stock-movements", data);
