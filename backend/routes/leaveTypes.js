const express = require("express");
const router = express.Router();
const LeaveType = require("../models/LeaveType");

router.get("/", async (req, res) => {
  try {
    const leaveTypes = await LeaveType.find();
    res.json(leaveTypes);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;