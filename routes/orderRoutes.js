const router = require("express").Router();
const c = require("../controllers/orderController");
const { requireAuth } = require("../middleware/viewMiddleware");
router.get("/checkout", requireAuth, c.checkoutPage);
router.post("/", requireAuth, c.place);
router.get("/", requireAuth, c.mine);
router.get("/:id", requireAuth, c.show);
module.exports = router;
