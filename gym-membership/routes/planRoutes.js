const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { validateObjectId, validatePlan } = require("../middleware/validate");
const { createPlan, getPlans, getPlan, updatePlan, deletePlan } = require("../controllers/planController");

const router = express.Router();
router.use(protect);

router.get("/", getPlans);
router.get("/:id", validateObjectId, getPlan);
router.post("/", authorize("admin"), validatePlan, createPlan);
router.put("/:id", authorize("admin"), validateObjectId, updatePlan);
router.delete("/:id", authorize("admin"), validateObjectId, deletePlan);

module.exports = router;
