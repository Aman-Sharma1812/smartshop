const mongoose = require("mongoose");
const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String, image: String, price: Number, quantity: Number
  }],
  shippingAddress: { type: String, required: true },
  subtotal: { type: Number, required: true },
  total: { type: Number, required: true },
  paymentMethod: { type: String, enum: ["cash_on_delivery", "demo"], default: "cash_on_delivery" },
  paymentStatus: { type: String, enum: ["pending", "paid"], default: "pending" },
  status: { type: String, enum: ["placed", "processing", "shipped", "delivered", "cancelled"], default: "placed" }
}, { timestamps: true });
module.exports = mongoose.model("Order", orderSchema);
