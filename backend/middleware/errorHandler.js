const errorHandler = (err, req, res, next) => {
  console.error("Error handler caught:", err.message);
  
  if (err.name === "ValidationError") {
    return res.status(400).json({ success: false, message: err.message });
  }
  
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid ID format" });
  }
  
  if (err.code === 11000) {
    return res.status(400).json({ success: false, message: "Duplicate field value entered" });
  }
  
  res.status(500).json({ success: false, message: "Internal Server Error" });
};

module.exports = errorHandler;