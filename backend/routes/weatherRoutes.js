const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const c = require("../controllers/weatherController");

// ADMIN
router.get("/", auth, admin, c.getAllCities);
router.post("/", auth, admin, c.addCity);
router.put("/:id", auth, admin, c.updateCity);
router.delete("/:id", auth, admin, c.deleteCity);

// USER
router.get("/:city", auth, c.getCity);

module.exports = router;
