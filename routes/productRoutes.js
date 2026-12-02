const router = require("express").Router();
const c = require("../controllers/productController");
router.get("/", c.index);
router.get("/:id", c.show);
module.exports = router;
