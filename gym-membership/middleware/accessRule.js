const Member = require("../models/Member");

// ROLE 4 - ACCESS RULE: a trainer sees only the members assigned to them.
// For list routes: build a filter that the controller adds to its query.
function memberScope(req, res, next) {
  req.memberFilter = req.user.role === "trainer" ? { trainer: req.user._id } : {};
  next();
}

// For routes with :id: load the member and refuse if it belongs to another trainer.
async function ownMemberOnly(req, res, next) {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found." });

    if (req.user.role === "trainer" && String(member.trainer) !== String(req.user._id))
      return res.status(403).json({ message: "Access denied: this member is not assigned to you." });

    req.member = member;
    next();
  } catch (error) {
    next(error);
  }
}

module.exports = { memberScope, ownMemberOnly };
