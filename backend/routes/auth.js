const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {
  try {
    const { email } = req.body;

    const employee = await Employee.findOne({ email });
    if (!employee) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { _id: employee._id, email: employee.email, role: employee.role },
      process.env.JWT_SECRET || "dev_secret_key",
      { expiresIn: "1h" }
    );

    res.json({
      success: true,
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        department: employee.department,
        designation: employee.designation,
        leaveBalance: employee.leaveBalance,
        role: employee.role,
      },
      token,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;