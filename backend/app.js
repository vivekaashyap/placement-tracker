const express = require("express");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");

const authRoutes = require("./routes/authRoutes");
const companyRoutes = require("./routes/companyRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const studentRoutes = require("./routes/studentRoutes");
const matcherRoutes = require("./routes/matcherRoutes");
const interviewCoachRoutes = require("./routes/interviewCoachRoutes");
const answerFeedbackRoutes = require("./routes/answerFeedbackRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const preparationPlanRoutes = require("./routes/preparationPlanRoutes");

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    message: {
        message: "Too many requests. Try again later."
    }
});

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/resume", matcherRoutes);
app.use("/api/interview-coach", interviewCoachRoutes);
app.use("/api/answer-feedback", answerFeedbackRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/preparation-plan", preparationPlanRoutes);

app.get("/", (req, res) => {
    res.send("Placement Tracker API is running");
});

module.exports = app;