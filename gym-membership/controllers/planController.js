const Plan = require("../models/Plan");

// ROLE 5: CRUD on plans
async function createPlan(req, res, next) {
  try {
    const plan = await Plan.create(req.body);
    res.status(201).json({ message: "Plan created.", plan });
  } catch (error) {
    next(error);
  }
}

async function getPlans(req, res, next) {
  try {
    const plans = await Plan.find().sort({ price: 1 });
    res.status(200).json({ count: plans.length, plans });
  } catch (error) {
    next(error);
  }
}

async function getPlan(req, res, next) {
  try {
    const plan = await Plan.findById(req.params.id);
    if (!plan) return res.status(404).json({ message: "Plan not found." });
    res.status(200).json({ plan });
  } catch (error) {
    next(error);
  }
}

async function updatePlan(req, res, next) {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!plan) return res.status(404).json({ message: "Plan not found." });
    res.status(200).json({ message: "Plan updated.", plan });
  } catch (error) {
    next(error);
  }
}

async function deletePlan(req, res, next) {
  try {
    const plan = await Plan.findByIdAndDelete(req.params.id);
    if (!plan) return res.status(404).json({ message: "Plan not found." });
    res.status(200).json({ message: "Plan deleted." });
  } catch (error) {
    next(error);
  }
}

module.exports = { createPlan, getPlans, getPlan, updatePlan, deletePlan };
