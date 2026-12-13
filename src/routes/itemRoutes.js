const express = require("express");
const itemController = require("../controllers/itemController");
const validateItem = require("../middlewares/validationMiddleware");

const router = express.Router();

router.get("/search", itemController.search);
router.get("/assignee/:assignee", itemController.getByAssignee);

router.get("/", itemController.getAll);
router.get("/:id", itemController.getById);

router.post("/", validateItem, itemController.create);
router.put("/:id", validateItem, itemController.update);
router.delete("/:id", itemController.remove);

module.exports = router;