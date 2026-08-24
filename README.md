# Employee Leave Management System

## Project Description
A web portal for TechSolutions Pvt Ltd to manage employee leave requests, replacing the inefficient WhatsApp-based system. The portal allows employees to apply for leave, managers to approve/reject leave, and HR to access an HR panel and reports.

## Technology Stack
- **Frontend**: React
- **Backend**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## MongoDB Setup
1. Install MongoDB Community Edition or use a cloud MongoDB service (MongoDB Atlas)
2. Start MongoDB service
3. Note your connection string (e.g., `mongodb://localhost:27017/leave_management`)

## Environment Variables
Create a `.env` file in the `backend/` directory with:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```
**Never commit real credentials to version control.**

The `.env.example` file provides a template:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

## Backend Installation
1. Navigate to `backend/` directory
2. Install dependencies:
   ```
   npm install
   ```

## Backend Run Command
Start the backend server:
```
npm start
```
or
```
node server.js
```
The server will run on `http://localhost:5000`

## Frontend Installation
1. Navigate to `frontend/` directory
2. Install dependencies:
   ```
   npm install
   ```

## Frontend Run Command
Start the frontend development server:
```
npm start
```
The frontend will be available at `http://localhost:3000`

## Seed/Demo Data Command
To create demo data for testing:
```
npm run seed
```
This creates:
- 4 employee accounts (HR, Manager, and 2 employees)
- 4 Leave Types (Casual, Sick, Earned, CompOff)
- Sample leave requests with various statuses

## API Endpoints

### Authentication
- `POST /api/v1/auth/login` - Login with employee email
  - Response: `{ employee, token, role }`

- `GET /api/v1/leave-types` - Get all leave types
  - Public endpoint

### Leave Requests
- `POST /api/v1/leaves` - Create new leave request
  - Requires auth
  - Validates leave balance
  - Deducts days from balance

- `GET /api/v1/leaves/my` - Get current employee's leave requests
  - Requires auth
  - Uses populate for leaveType details

- `PATCH /api/v1/leaves/:id/status` - Update leave request status
  - Requires auth
  - Allowed status: "approved", "rejected"
  - Returns 400 for invalid status

## Authentication/Testing Instructions
1. Start the backend server (`npm start` in backend directory)
2. Start the frontend development server (`npm start` in frontend directory)
3. Access the application at `http://localhost:3000`
4. Login using demo credentials:
   - HR: hr@techsolutions.com
   - Manager: manager@techsolutions.com
   - Employee 1: john@techsolutions.com
   - Employee 2: jane@techsolutions.com
5. Default password: "password" (or any value - the login checks only email)

## MongoDB Compass Verification
1. Open MongoDB Compass
2. Connect to your MongoDB instance
3. Verify the following collections exist:
   - `employees`: Contains employee records with name, email, department, designation, leaveBalance, role
   - `leave_types`: Contains Casual, Sick, Earned, CompOff types with maxDaysPerYear
   - `leave_requests`: Contains leave requests with employeeId, leaveTypeId, fromDate, toDate, days, reason, status

Expected documents in `employees`:
- HR Manager (hr@techsolutions.com, role: hr)
- Dept Manager (manager@techsolutions.com, role: manager)
- John Doe (john@techsolutions.com, role: employee)
- Jane Smith (jane@techsolutions.com, role: employee)

Expected documents in `leave_types`:
- Casual (max 10 days/year)
- Sick (max 5 days/year)
- Earned (max 15 days/year)
- CompOff (max 5 days/year)

Expected documents in `leave_requests`:
- 3 sample requests with pending, approved, and rejected statuses

## Project Folder Structure
```
itue301-exam-24CE058-C1/
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── LeaveRequestCard.jsx
│       │   └── Navigation.jsx
│       ├── pages/
│       │   ├── LoginPage.jsx
│       │   ├── ApplyLeavePage.jsx
│       │   ├── MyLeavesPage.jsx
│       │   └── HRPanel.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── models/
│   │   ├── Employee.js
│   │   ├── LeaveType.js
│   │   └── LeaveRequest.js
│   ├── middleware/
│   │   ├── authGuard.js
│   │   ├── requestLogger.js
│   │   └── errorHandler.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── leaveTypes.js
│   │   └── leaves.js
│   ├── .env
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

## Required Screenshots for Practical Report
1. Login page with successful login redirect
2. Apply Leave page with form and calculated days
3. My Leaves page showing leave requests with filter options
4. HR Panel page showing leave requests and approve/reject functionality
5. Leave Request Card with status badges (pending/yellow, approved/green, rejected/red)
6. MongoDB Compass showing employee and leave request collections
7. API responses from Postman/Thunder Client for all endpoints