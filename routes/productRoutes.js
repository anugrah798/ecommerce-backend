const express = require("express");

const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Anyone can view products
router.get("/", getProducts);
router.get("/:id", getProductById);

// Only admin can create/update/delete products
router.post("/", protect, authorize("admin"), createProduct);
router.put("/:id", protect, authorize("admin"), updateProduct);
router.delete("/:id", protect, authorize("admin"), deleteProduct);

module.exports = router;