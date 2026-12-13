const Member = require("../models/Member");
const Plan = require("../models/Plan");

// ROLE 5: CRUD on members
async function createMember(req, res, next) {
  try {
    const { name, phone } = req.body;
    // A trainer's new member is assigned to that trainer. An admin may pass a trainer id.
    const trainer = req.user.role === "admin" && req.body.trainer ? req.body.trainer : req.user._id;
    const member = await Member.create({ name, phone, trainer });
    res.status(201).json({ message: "Member created.", member });
  } catch (error) {
    next(error);
  }
}

async function getMembers(req, res, next) {
  try {
    const members = await Member.find(req.memberFilter).populate("currentPlan", "name durationDays");
    res.status(200).json({ count: members.length, members });
  } catch (error) {
    next(error);
  }
}

async function getMember(req, res) {
  res.status(200).json({ member: req.member });
}

async function updateMember(req, res, next) {
  try {
    const { name, phone } = req.body;
    if (name) req.member.name = name;
    if (phone) req.member.phone = phone;
    await req.member.save();
    res.status(200).json({ message: "Member updated.", member: req.member });
  } catch (error) {
    next(error);
  }
}

async function deleteMember(req, res, next) {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Member deleted." });
  } catch (error) {
    next(error);
  }
}

// ROLE 5 - LIMIT RULE: a member can have only one active plan at a time.
async function assignPlan(req, res, next) {
  try {
    const plan = await Plan.findById(req.body.planId);
    if (!plan) return res.status(404).json({ message: "Plan not found." });

    const member = req.member;
    const now = new Date();

    if (member.currentPlan && member.planEnd > now)
      return res.status(400).json({
        message: "Member already has an active plan. Assign a new plan only after it expires.",
      });

    member.currentPlan = plan._id;
    member.planStart = now;
    member.planEnd = new Date(now.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);
    await member.save();

    res.status(200).json({ message: "Plan assigned.", member });
  } catch (error) {
    next(error);
  }
}

module.exports = { createMember, getMembers, getMember, updateMember, deleteMember, assignPlan };
