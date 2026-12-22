const express = require("express");
const protect = require("../middleware/authMiddleware");
const matchResume = require("../services/resumeMatcher");

const router = express.Router();

function removeBasicPersonalData(text) {
    return text
        .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[EMAIL]")
        .replace(/\b\d{10}\b/g, "[PHONE]");
}

router.post("/match", protect, async(req, res) => {
    if (req.user.role !== "student") {
        return res.status(403).json({
            message: "Student access required"
        });
    }

    const { resumeText, jobDescription, consent } = req.body || {};
    console.log("Consent:", consent, "Type:", typeof consent);

    if (consent !== true) {
        return res.status(400).json({
            message: "Consent required"
        });
    }

    if (
        typeof resumeText !== "string" ||
        typeof jobDescription !== "string" ||
        !resumeText.trim() ||
        !jobDescription.trim() ||
        resumeText.length > 12000 ||
        jobDescription.length > 12000
    ) {
        return res.status(400).json({
            message: "Invalid resume or job description"
        });
    }

    try {
        const result = await matchResume({
            resumeText: removeBasicPersonalData(resumeText),
            jobDescription: removeBasicPersonalData(jobDescription),
            consent
        });

        return res.status(200).json(result);
    } catch (error) {
        return res.status(503).json({
            message: "AI matching failed. Please try again."
        });
    }
});

module.exports = router;