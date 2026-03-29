const router = require("express").Router();
const { protect, admin } = require("../middleware/authMiddleware");
const controller = require("../controllers/taskController");

router.use(protect);

router.post("/", controller.createTask);
router.get("/", controller.getTasks);
router.delete("/:id", controller.deleteTask);

module.exports = router;