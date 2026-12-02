const Product = require("../models/Product");
const Order = require("../models/Order");
exports.checkoutPage = async (req, res, next) => {
  try {
    const cart = req.session.cart || [];
    if (!cart.length) { req.session.error = "Your cart is empty."; return res.redirect("/cart"); }
    const products = await Product.find({ _id: { $in: cart.map(i => i.productId) }, isActive: true });
    const items = cart.map(i => {
      const p = products.find(x => x._id.toString() === i.productId);
      return p ? { product: p, quantity: i.quantity, lineTotal: p.price * i.quantity } : null;
    }).filter(Boolean);
    res.render("orders/checkout", { title: "Checkout", items, subtotal: items.reduce((n, i) => n + i.lineTotal, 0) });
  } catch (err) { next(err); }
};
exports.place = async (req, res, next) => {
  try {
    const cart = req.session.cart || [];
    if (!cart.length) return res.redirect("/cart");
    const products = await Product.find({ _id: { $in: cart.map(i => i.productId) }, isActive: true });
    const items = [];
    for (const entry of cart) {
      const p = products.find(x => x._id.toString() === entry.productId);
      if (!p || p.stock < entry.quantity) {
        req.session.error = `Insufficient stock for ${p ? p.name : "an item"}.`;
        return res.redirect("/cart");
      }
      items.push({ product: p._id, name: p.name, image: p.image, price: p.price, quantity: entry.quantity });
    }
    const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0);
    const order = await Order.create({
      customer: req.session.userId, items, shippingAddress: req.body.shippingAddress,
      subtotal, total: subtotal, paymentMethod: "cash_on_delivery"
    });
    for (const entry of cart) await Product.updateOne({ _id: entry.productId }, { $inc: { stock: -entry.quantity } });
    req.session.cart = [];
    req.session.success = "Your order has been placed successfully.";
    res.redirect(`/orders/${order._id}`);
  } catch (err) { next(err); }
};
exports.mine = async (req, res, next) => {
  try {
    const orders = await Order.find({ customer: req.session.userId }).sort({ createdAt: -1 });
    res.render("orders/index", { title: "My orders", orders });
  } catch (err) { next(err); }
};
exports.show = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, customer: req.session.userId });
    if (!order) return res.status(404).render("pages/error", { title: "Order not found", message: "We couldn't find this order." });
    res.render("orders/show", { title: "Order details", order });
  } catch (err) { next(err); }
};
