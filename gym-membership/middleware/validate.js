const mongoose = require("mongoose");

// ROLE 6: reject a malformed :id before it reaches the database
function validateObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id))
    return res.status(400).json({ message: "Invalid id format." });
  next();
}

// ROLE 6: check the body of POST /api/members
function validateMember(req, res, next) {
  const { name, phone } = req.body;
  if (!name || !phone)
    return res.status(400).json({ message: "Name and phone are required." });
  if (!/^[0-9]{10}$/.test(phone))
    return res.status(400).json({ message: "Phone must be exactly 10 digits." });
  next();
}

// ROLE 6: check the body of POST /api/plans
function validatePlan(req, res, next) {
  const { name, price, durationDays } = req.body;
  if (!name || price === undefined || durationDays === undefined)
    return res.status(400).json({ message: "Name, price and durationDays are required." });
  if (typeof price !== "number" || price < 0)
    return res.status(400).json({ message: "Price must be a number of 0 or more." });
  if (!Number.isInteger(durationDays) || durationDays < 1)
    return res.status(400).json({ message: "durationDays must be a whole number of 1 or more." });
  next();
}

module.exports = { validateObjectId, validateMember, validatePlan };
