const bcrypt = require("bcryptjs");
const { validationResult } = require("express-validator");
const User = require("../models/User");

exports.loginPage = (req, res) => res.render("auth/login", { title: "Sign in" });
exports.registerPage = (req, res) => res.render("auth/register", { title: "Create account" });
exports.register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) { req.session.error = errors.array()[0].msg; return res.redirect("/auth/register"); }
    const { name, email, password } = req.body;
    if (await User.findOne({ email: email.toLowerCase() })) {
      req.session.error = "An account with this email already exists."; return res.redirect("/auth/register");
    }
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, passwordHash });
    req.session.userId = user._id;
    req.session.success = "Welcome to SmartShop!";
    res.redirect("/");
  } catch (err) { next(err); }
};
exports.login = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: (req.body.email || "").toLowerCase() }).select("+passwordHash");
    if (!user || !(await bcrypt.compare(req.body.password || "", user.passwordHash))) {
      req.session.error = "Invalid email or password."; return res.redirect("/auth/login");
    }
    req.session.userId = user._id;
    req.session.success = `Welcome back, ${user.name}!`;
    res.redirect(user.role === "admin" ? "/admin" : "/");
  } catch (err) { next(err); }
};
exports.logout = (req, res) => req.session.destroy(() => res.redirect("/"));
exports.profile = (req, res) => res.render("customer/profile", { title: "My account" });
