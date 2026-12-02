const User = require("../models/User");
exports.attachUser = async (req, res, next) => {
  try {
    res.locals.currentUser = req.session.userId ? await User.findById(req.session.userId).select("-passwordHash") : null;
    next();
  } catch (err) { next(err); }
};
exports.flashLocals = (req, res, next) => {
  res.locals.success = req.session.success || null;
  res.locals.error = req.session.error || null;
  delete req.session.success;
  delete req.session.error;
  res.locals.cartCount = req.session.cart ? req.session.cart.reduce((n, item) => n + item.quantity, 0) : 0;
  next();
};
exports.requireAuth = (req, res, next) => {
  if (!req.session.userId) { req.session.error = "Please sign in to continue."; return res.redirect("/auth/login"); }
  next();
};
exports.requireAdmin = (req, res, next) => {
  if (!req.session.userId || !res.locals.currentUser || res.locals.currentUser.role !== "admin") {
    req.session.error = "Administrator access required.";
    return res.redirect("/auth/login");
  }
  next();
};
