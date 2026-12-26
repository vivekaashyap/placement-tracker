const express = require("express");
const protect = require("../middleware/authMiddleware");
const getAnswerFeedback = require("../services/answerFeedback");

const router = express.Router();

router.post("/", protect, async(req, res) => {
    if (req.user.role !== "student") {
        return res.status(403).json({
            message: "Student access required"
        });
    }

    const { question, answer } = req.body || {};

    if (
        typeof question !== "string" ||
        !question.trim() ||
        question.length > 1000 ||
        typeof answer !== "string" ||
        !answer.trim() ||
        answer.length > 4000
    ) {
        return res.status(400).json({
            message: "Invalid question or answer"
        });
    }

    try {
        const feedback = await getAnswerFeedback(question, answer);

        return res.status(200).json({ feedback });
    } catch (error) {
        console.error("Answer Feedback error:", error.message);

        return res.status(503).json({
            message: "Feedback generation failed. Please try again."
        });
    }
});

module.exports = router;