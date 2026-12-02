const Product = require("../models/Product");
exports.index = async (req, res, next) => {
  try {
    const { q, category, sort } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = category;
    if (q) filter.$text = { $search: q };
    const sortMap = { price_asc: { price: 1 }, price_desc: { price: -1 }, newest: { createdAt: -1 } };
    const products = await Product.find(filter).sort(sortMap[sort] || { createdAt: -1 });
    const categories = await Product.distinct("category", { isActive: true });
    res.render("products/index", { title: "Shop all products", products, categories, filters: { q: q || "", category: category || "", sort: sort || "" } });
  } catch (err) { next(err); }
};
exports.show = async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isActive: true });
    if (!product) return res.status(404).render("pages/error", { title: "Product not found", message: "This product is unavailable." });
    const related = await Product.find({ category: product.category, _id: { $ne: product._id }, isActive: true }).limit(4);
    res.render("products/show", { title: product.name, product, related });
  } catch (err) { next(err); }
};
