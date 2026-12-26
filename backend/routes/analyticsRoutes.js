const express = require("express");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const getApplicationAnalytics = require("../services/applicationAnalytics");

const router = express.Router();

router.get("/", protect, adminOnly, async(req, res) => {
    try {
        const analytics = await getApplicationAnalytics();

        return res.status(200).json(analytics);
    } catch (error) {
        console.error("Analytics error:", error.message);

        return res.status(500).json({
            message: "Failed to load analytics"
        });
    }
});

module.exports = router;