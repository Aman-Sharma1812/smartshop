const Product = require("../models/Product");
const Order = require("../models/Order");
exports.dashboard = async (req, res, next) => {
  try {
    const [products, orders, revenue] = await Promise.all([
      Product.countDocuments(), Order.countDocuments(), Order.aggregate([{ $match: { status: { $ne: "cancelled" } } }, { $group: { _id: null, total: { $sum: "$total" } } }])
    ]);
    res.render("admin/dashboard", { title: "Admin dashboard", stats: { products, orders, revenue: revenue[0]?.total || 0 } });
  } catch (err) { next(err); }
};
exports.products = async (req, res, next) => {
  try { const products = await Product.find().sort({ createdAt: -1 }); res.render("admin/products", { title: "Manage products", products }); }
  catch (err) { next(err); }
};
exports.newProduct = (req, res) => res.render("admin/product-form", { title: "Add product", product: {} });
exports.createProduct = async (req, res, next) => {
  try {
    await Product.create({ name: req.body.name, description: req.body.description, price: Number(req.body.price), compareAtPrice: Number(req.body.compareAtPrice) || 0, category: req.body.category, image: req.body.image, stock: Number(req.body.stock) || 0 });
    req.session.success = "Product created.";
    res.redirect("/admin/products");
  } catch (err) { next(err); }
};
exports.editProduct = async (req, res, next) => {
  try { const product = await Product.findById(req.params.id); if (!product) return res.redirect("/admin/products"); res.render("admin/product-form", { title: "Edit product", product }); }
  catch (err) { next(err); }
};
exports.updateProduct = async (req, res, next) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, { name: req.body.name, description: req.body.description, price: Number(req.body.price), compareAtPrice: Number(req.body.compareAtPrice) || 0, category: req.body.category, image: req.body.image, stock: Number(req.body.stock) || 0, isActive: req.body.isActive === "on" }, { runValidators: true });
    req.session.success = "Product updated.";
    res.redirect("/admin/products");
  } catch (err) { next(err); }
};
exports.deleteProduct = async (req, res, next) => {
  try { await Product.findByIdAndDelete(req.params.id); req.session.success = "Product deleted."; res.redirect("/admin/products"); }
  catch (err) { next(err); }
};
exports.orders = async (req, res, next) => {
  try { const orders = await Order.find().populate("customer", "name email").sort({ createdAt: -1 }); res.render("admin/orders", { title: "Manage orders", orders }); }
  catch (err) { next(err); }
};
exports.updateOrder = async (req, res, next) => {
  try { await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }); req.session.success = "Order status updated."; res.redirect("/admin/orders"); }
  catch (err) { next(err); }
};
