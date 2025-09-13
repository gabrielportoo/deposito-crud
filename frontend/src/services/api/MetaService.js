import api from "./axios";

// ----- SUPPLIERS -----
export const listSuppliers = () => api.get("/suppliers");
export const createSupplier = (data) => api.post("/suppliers", data);
export const deleteSupplier = (id) => api.delete(`/suppliers/${id}`);
export const updateSupplier = (id, data) => api.put(`/suppliers/${id}`, data);

// ----- CATEGORIES -----
export const listCategories = () => api.get("/categories");
export const createCategory = (dataOrName) =>
  api.post(
    "/categories",
    typeof dataOrName === "string" ? { name: dataOrName } : dataOrName
  );
export const deleteCategory = (id) => api.delete(`/categories/${id}`);
