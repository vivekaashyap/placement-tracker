require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
const companyRoutes = require("./routes/companyRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const { rateLimit } = require("express-rate-limit");
const cors = require("cors");


const studentRoutes = require("./routes/studentRoutes");
const matcherRoutes = require("./routes/matcherRoutes");
const interviewCoachRoutes = require("./routes/interviewCoachRoutes");
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  message: {
    message: "Too many requests. Try again later.",
  },
});

app.use(express.json());

app.use("/api/auth", authLimiter, authRoutes);

app.use("/api/students", studentRoutes);

app.use("/api/companies", companyRoutes);

app.use("/api/applications", applicationRoutes);

app.use("/api/resume", matcherRoutes);

app.use("/api/interview-coach", interviewCoachRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("Placement Tracker API is running");
});
const dns = require("dns");
dns.setServers(["8.8.8.8"]);
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Database connection error:", error.message);
    });