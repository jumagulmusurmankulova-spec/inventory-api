const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true,
    trim: true,
  },
  sku: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, "Quantity must be greater than 0"],
  },
  price: {
    type: Number,
    required: true,
    min: [1, "Price must be greater than 0"],
  },
  category: {
    type: String,
    default: "General",
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Inventory", inventorySchema);
