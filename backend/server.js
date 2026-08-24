const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const requestLogger = require("./middleware/requestLogger");
const authGuard = require("./middleware/authGuard");
const errorHandler = require("./middleware/errorHandler");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(requestLogger);

const authRoutes = require("./routes/auth");
const leaveTypesRoutes = require("./routes/leaveTypes");
const leavesRoutes = require("./routes/leaves");

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/leave-types", leaveTypesRoutes);
app.use("/api/v1/leaves", leavesRoutes);

app.use(errorHandler);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log(err));