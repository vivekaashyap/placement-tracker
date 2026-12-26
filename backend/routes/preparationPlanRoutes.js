const express = require("express");
const protect = require("../middleware/authMiddleware");
const PreparationPlan = require("../models/preparationPlanModel");
const generatePreparationPlan = require("../services/generatePreparationPlan");

const router = express.Router();

router.post("/", protect, async(req, res) => {
    if (req.user.role !== "student") {
        return res.status(403).json({
            message: "Student access required"
        });
    }

    const { skillGaps } = req.body || {};

    if (!Array.isArray(skillGaps) ||
        skillGaps.length < 1 ||
        skillGaps.length > 10 ||
        !skillGaps.every(skill =>
            typeof skill === "string" &&
            skill.trim() &&
            skill.length <= 80
        )
    ) {
        return res.status(400).json({
            message: "Invalid skill gaps"
        });
    }

    try {
        const existingPlan = await PreparationPlan.findOne({
            user: req.user.id
        });

        if (existingPlan) {
            return res.status(409).json({
                message: "Preparation plan already exists"
            });
        }

        const tasks = await generatePreparationPlan(skillGaps);

        const plan = await PreparationPlan.create({
            user: req.user.id,
            skillGaps,
            tasks
        });

        return res.status(201).json(plan);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Preparation plan already exists"
            });
        }

        console.error("Preparation plan error:", error.message);

        return res.status(503).json({
            message: "Preparation plan generation failed"
        });
    }
});
router.get("/", protect, async(req, res) => {
    if (req.user.role !== "student") {
        return res.status(403).json({
            message: "Student access required"
        });
    }

    try {
        const plan = await PreparationPlan.findOne({
            user: req.user.id
        });

        if (!plan) {
            return res.status(404).json({
                message: "Preparation plan not found"
            });
        }

        return res.json(plan);
    } catch (error) {
        return res.status(500).json({
            message: "Failed to load plan"
        });
    }
});

router.patch("/tasks/:taskId", protect, async(req, res) => {
    if (req.user.role !== "student") {
        return res.status(403).json({
            message: "Student access required"
        });
    }

    const { completed } = req.body || {};

    if (
        typeof completed !== "boolean" ||
        !/^[a-fA-F0-9]{24}$/.test(req.params.taskId)
    ) {
        return res.status(400).json({
            message: "Invalid task ID or completed value"
        });
    }

    try {
        const plan = await PreparationPlan.findOneAndUpdate({
            user: req.user.id,
            "tasks._id": req.params.taskId
        }, {
            $set: {
                "tasks.$.completed": completed
            }
        }, {
            returnDocument: "after",
            runValidators: true
        });

        if (!plan) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.json(plan);
    } catch (error) {
        return res.status(500).json({
            message: "Failed to update task"
        });
    }
});

module.exports = router;