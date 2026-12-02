const Product = require("../models/Product");
exports.index = async (req, res, next) => {
  try {
    const cart = req.session.cart || [];
    const ids = cart.map(i => i.productId);
    const products = await Product.find({ _id: { $in: ids }, isActive: true });
    const items = cart.map(item => {
      const product = products.find(p => p._id.toString() === item.productId);
      return product ? { product, quantity: item.quantity, lineTotal: product.price * item.quantity } : null;
    }).filter(Boolean);
    res.render("cart/index", { title: "Your cart", items, subtotal: items.reduce((n, i) => n + i.lineTotal, 0) });
  } catch (err) { next(err); }
};
exports.add = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product || !product.isActive || product.stock < 1) { req.session.error = "This product is currently unavailable."; return res.redirect("/products"); }
    req.session.cart = req.session.cart || [];
    const found = req.session.cart.find(i => i.productId === product._id.toString());
    if (found) found.quantity = Math.min(found.quantity + 1, product.stock);
    else req.session.cart.push({ productId: product._id.toString(), quantity: 1 });
    req.session.success = "Added to your cart.";
    res.redirect(req.get("referer") || "/cart");
  } catch (err) { next(err); }
};
exports.update = async (req, res) => {
  const qty = Math.max(1, Math.min(20, Number(req.body.quantity) || 1));
  const item = (req.session.cart || []).find(i => i.productId === req.params.id);
  if (item) item.quantity = qty;
  res.redirect("/cart");
};
exports.remove = async (req, res) => {
  req.session.cart = (req.session.cart || []).filter(i => i.productId !== req.params.id);
  req.session.success = "Item removed from cart.";
  res.redirect("/cart");
};
