const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { memberScope, ownMemberOnly } = require("../middleware/accessRule");
const { validateObjectId, validateMember } = require("../middleware/validate");
const {
  createMember, getMembers, getMember, updateMember, deleteMember, assignPlan,
} = require("../controllers/memberController");
const { checkIn } = require("../controllers/checkinController");

const router = express.Router();
router.use(protect);

router.post("/", validateMember, createMember);
router.get("/", memberScope, getMembers);
router.get("/:id", validateObjectId, ownMemberOnly, getMember);
router.put("/:id", validateObjectId, ownMemberOnly, updateMember);
router.delete("/:id", authorize("admin"), validateObjectId, deleteMember);
router.post("/:id/plan", validateObjectId, ownMemberOnly, assignPlan);
router.post("/:id/checkin", validateObjectId, ownMemberOnly, checkIn);

module.exports = router;
