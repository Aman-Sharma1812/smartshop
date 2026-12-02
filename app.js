require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const adminRoutes = require("./routes/adminRoutes");
const { attachUser, flashLocals } = require("./middleware/viewMiddleware");
const Product = require("./models/Product");

const app = express();
const PORT = process.env.PORT || 5000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(helmet({ contentSecurityPolicy: false }));
app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(session({
  secret: process.env.SESSION_SECRET || "development-only-change-this-secret",
  resave: false,
  saveUninitialized: false,
  store: process.env.MONGODB_URI ? MongoStore.create({ mongoUrl: process.env.MONGODB_URI }) : undefined,
  cookie: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 1000 * 60 * 60 * 24 * 7 }
}));
app.use(attachUser);
app.use(flashLocals);

app.get("/", async (req, res, next) => {
  try {
    const featured = await Product.find({ isActive: true }).sort({ createdAt: -1 }).limit(8);
    const categories = await Product.distinct("category", { isActive: true });
    res.render("pages/home", { title: "SmartShop | Shop smarter", featured, categories });
  } catch (err) { next(err); }
});

app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);
app.use("/admin", adminRoutes);

app.get("/health", (req, res) => res.json({ status: "ok", app: "SmartShop" }));
app.use((req, res) => res.status(404).render("pages/error", { title: "Page not found", message: "We couldn't find that page." }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).render("pages/error", {
    title: "Something went wrong",
    message: process.env.NODE_ENV === "production" ? "Please try again later." : err.message
  });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    console.log("MongoDB URI", process.env.MONGODB_URI)
    app.listen(PORT, () => console.log(`SmartShop running at http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
