const express = require("express");
const protect = require("../middleware/authMiddleware");
const generateQuestions = require("../services/interviewCoach");

const router = express.Router();

router.post("/questions", protect, async(req, res) => {
    if (req.user.role !== "student") {
        return res.status(403).json({
            message: "Student access required"
        });
    }

    const { jobRole, skillGaps } = req.body || {};

    if (
        typeof jobRole !== "string" ||
        !jobRole.trim() ||
        jobRole.length > 100 ||
        !Array.isArray(skillGaps) ||
        skillGaps.length > 15 ||
        !skillGaps.every(gap =>
            typeof gap === "string" &&
            gap.trim() &&
            gap.length <= 80
        )
    ) {
        return res.status(400).json({
            message: "Invalid job role or skill gaps"
        });
    }

    try {
        const questions = await generateQuestions(jobRole, skillGaps);

        return res.status(200).json({ questions });
    } catch (error) {
        console.error("Interview Coach error:", error.message);

        return res.status(503).json({
            message: "Question generation failed. Please try again."
        });
    }
});

module.exports = router;