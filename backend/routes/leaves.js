const express = require("express");
const router = express.Router();
const authGuard = require("../middleware/authGuard");
const LeaveRequest = require("../models/LeaveRequest");
const Employee = require("../models/Employee");

router.post("/", authGuard, async (req, res) => {
  try {
    const { leaveTypeId, fromDate, toDate, days, reason } = req.body;
    const employeeId = req.employee._id;

    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ success: false, message: "Employee not found" });
    }

    if (days > employee.leaveBalance) {
      return res.status(400).json({
        success: false,
        message: "Insufficient leave balance.",
      });
    }

    const leaveRequest = new LeaveRequest({
      employeeId,
      leaveTypeId,
      fromDate,
      toDate,
      days,
      reason,
      status: "pending",
    });

    await leaveRequest.save();

    employee.leaveBalance -= days;
    await employee.save();

    res.status(201).json({
      success: true,
      message: "Leave request created successfully",
      leaveRequest,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/my", authGuard, async (req, res) => {
  try {
    const leaveRequests = await LeaveRequest.find({ employeeId: req.employee._id })
      .populate("leaveTypeId", "name maxDaysPerYear")
      .sort({ createdAt: -1 });

    res.json(leaveRequests);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.patch("/:id/status", authGuard, async (req, res) => {
  try {
    const { status } = req.body;

    if (status !== "approved" && status !== "rejected") {
      return res.status(400).json({
        success: false,
        message: "Invalid status value. Allowed: approved, rejected",
      });
    }

    const leaveRequest = await LeaveRequest.findById(req.params.id);
    if (!leaveRequest) {
      return res.status(404).json({ success: false, message: "Leave request not found" });
    }

    leaveRequest.status = status;
    await leaveRequest.save();

    res.json({
      success: true,
      message: `Leave request ${status} successfully`,
      leaveRequest,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;