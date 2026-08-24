require("dotenv").config();
const mongoose = require("mongoose");
const Employee = require("./models/Employee");
const LeaveType = require("./models/LeaveType");
const LeaveRequest = require("./models/LeaveRequest");

const seedDemoData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Clear existing data
    await Employee.deleteMany({});
    await LeaveType.deleteMany({});
    await LeaveRequest.deleteMany({});

    // Create employee accounts
    const hrEmployee = new Employee({
      name: "HR Manager",
      email: "hr@techsolutions.com",
      department: "Human Resources",
      designation: "HR Manager",
      role: "hr",
      leaveBalance: 30,
    });

    const managerEmployee = new Employee({
      name: "Dept Manager",
      email: "manager@techsolutions.com",
      department: "Engineering",
      designation: "Engineering Manager",
      role: "manager",
      leaveBalance: 25,
    });

    const employee1 = new Employee({
      name: "John Doe",
      email: "john@techsolutions.com",
      department: "Engineering",
      designation: "Software Engineer",
      role: "employee",
      leaveBalance: 20,
    });

    const employee2 = new Employee({
      name: "Jane Smith",
      email: "jane@techsolutions.com",
      department: "Marketing",
      designation: "Marketing Executive",
      role: "employee",
      leaveBalance: 20,
    });

    await Promise.all([
      hrEmployee.save(),
      managerEmployee.save(),
      employee1.save(),
      employee2.save(),
    ]);

    // Create Leave Types
    const leaveTypes = [
      { name: "Casual", maxDaysPerYear: 10 },
      { name: "Sick", maxDaysPerYear: 5 },
      { name: "Earned", maxDaysPerYear: 15 },
      { name: "CompOff", maxDaysPerYear: 5 },
    ];

    await LeaveType.deleteMany({});
    await Promise.all(leaveTypes.map((lt) => new LeaveType(lt).save()));

    // Create sample leave requests
    const casualType = await LeaveType.findOne({ name: "Casual" });
    const sickType = await LeaveType.findOne({ name: "Sick" });

    const leaveRequests = [
      new LeaveRequest({
        employeeId: employee1._id,
        leaveTypeId: casualType._id,
        fromDate: new Date("2024-10-15"),
        toDate: new Date("2024-10-16"),
        days: 2,
        reason: "Personal work",
        status: "pending",
      }),
      new LeaveRequest({
        employeeId: employee2._id,
        leaveTypeId: sickType._id,
        fromDate: new Date("2024-10-20"),
        toDate: new Date("2024-10-22"),
        days: 3,
        reason: "Fever and flu",
        status: "approved",
      }),
      new LeaveRequest({
        employeeId: employee1._id,
        leaveTypeId: casualType._id,
        fromDate: new Date("2024-11-01"),
        toDate: new Date("2024-11-03"),
        days: 3,
        reason: "Family function",
        status: "rejected",
      }),
    ];

    await Promise.all(leaveRequests.map((lr) => lr.save()));

    // Update leave balances after creating requests
    employee1.leaveBalance -= 2; // 2 days first request
    employee2.leaveBalance -= 3; // 3 days second request
    await Promise.all([employee1.save(), employee2.save()]);

    console.log("Demo data seeded successfully!");
    console.log("Employees created:");
    console.log("- HR: hr@techsolutions.com");
    console.log("- Manager: manager@techsolutions.com");
    console.log("- Employee 1: john@techsolutions.com");
    console.log("- Employee 2: jane@techsolutions.com");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding demo data:", error);
    process.exit(1);
  }
};

seedDemoData();