const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ROLE 4: check the token and load the user
async function protect(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer "))
      return res.status(401).json({ message: "Not authorised: token missing." });

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "Not authorised: user no longer exists." });

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "Not authorised: token invalid or expired." });
  }
}

// ROLE 4: allow only certain roles
function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return res.status(403).json({ message: "Forbidden: your role cannot do this." });
    next();
  };
}

module.exports = { protect, authorize };
