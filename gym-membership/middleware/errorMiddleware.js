// ROLE 6: one place that turns every error into clean JSON
function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }
  if (err.code === 11000)
    return res.status(409).json({ message: "Duplicate value: that record already exists." });
  if (err.name === "CastError")
    return res.status(400).json({ message: "Invalid value for " + err.path });

  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server." });
}

module.exports = { notFound, errorHandler };
