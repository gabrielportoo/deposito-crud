const { Router } = require("express");
const AuthController = require("./controllers/AuthController");
const ProductController = require("./controllers/ProductController");
const SupplierController = require("./controllers/SupplierController");
const CategoryController = require("./controllers/CategoryController");
const StockController = require("./controllers/StockController");

const router = Router();

// auth
router.post("/auth/register", AuthController.register);
router.post("/auth/login", AuthController.login);

// protected middleware
const requireAuth = require("./utils/requireAuth");

// resources
router.get("/products", requireAuth, ProductController.index);
router.post("/products", requireAuth, ProductController.store);
router.get("/products/:id", requireAuth, ProductController.show);
router.put("/products/:id", requireAuth, ProductController.update);
router.delete("/products/:id", requireAuth, ProductController.destroy);

router.get("/suppliers", requireAuth, SupplierController.index);
router.post("/suppliers", requireAuth, SupplierController.store);
router.put("/suppliers/:id", requireAuth, SupplierController.update);
router.delete("/suppliers/:id", requireAuth, SupplierController.destroy);

router.get("/categories", requireAuth, CategoryController.index);
router.post("/categories", requireAuth, CategoryController.store);
router.delete("/categories/:id", requireAuth, CategoryController.destroy);

// estoque
router.post("/stock-movements", requireAuth, StockController.store);

module.exports = router;
