const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 140 },
  description: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  compareAtPrice: { type: Number, min: 0, default: 0 },
  category: { type: String, required: true, trim: true },
  image: { type: String, default: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800" },
  stock: { type: Number, default: 0, min: 0 },
  isActive: { type: Boolean, default: true },
  rating: { type: Number, default: 0, min: 0, max: 5 }
}, { timestamps: true });
productSchema.index({ name: "text", description: "text", category: "text" });
module.exports = mongoose.model("Product", productSchema);
