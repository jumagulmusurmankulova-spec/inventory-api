const Inventory = require("../models/Inventory");
const mongoose = require("mongoose");

exports.createProduct = async (req, res) => {
  try {
    const { productName, sku, quantity, price, category } = req.body;

    if (quantity <= 0 || price <= 0) {
      return res.status(400).json({ message: "Quantity and price must be greater than 0" });
    }

    const existing = await Inventory.findOne({ sku });
    if (existing) {
      return res.status(400).json({ message: "SKU already exists" });
    }

    const product = await Inventory.create({
      productName,
      sku,
      quantity,
      price,
      category,
    });

    res.status(201).json({
      message: "Product added successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Inventory.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "Invalid product ID" });
    }

    const product = await Inventory.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, price, sku } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "Invalid product ID" });
    }

    if (quantity !== undefined && quantity <= 0)
      return res.status(400).json({ message: "Quantity must be > 0" });

    if (price !== undefined && price <= 0)
      return res.status(400).json({ message: "Price must be > 0" });

    if (sku) {
      const existing = await Inventory.findOne({ sku });
      if (existing && existing._id.toString() !== id)
        return res.status(400).json({ message: "SKU already exists" });
    }

    const product = await Inventory.findByIdAndUpdate(id, req.body, { new: true });

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product updated", data: product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "Invalid product ID" });
    }

    const product = await Inventory.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
