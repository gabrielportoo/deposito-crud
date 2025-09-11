import api from "./axios";
export const listSuppliers = () => api.get("/suppliers");
export const createSupplier = (data) => api.post("/suppliers", data);
export const listCategories = () => api.get("/categories");
export const createCategory = (data) => api.post("/categories", data);
