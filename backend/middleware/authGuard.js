const jwt = require("jsonwebtoken");

const authGuard = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ success: false, message: "Missing Authorization header" });
  }
  
  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ success: false, message: "Invalid token format" });
  }
  
  const token = parts[1];
  
  if (!token) {
    return res.status(401).json({ success: false, message: "Missing token" });
  }
  
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev_secret_key");
    req.employee = payload;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};

module.exports = authGuard;