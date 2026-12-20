const express = require("express");
const Application = require("../models/applicationModel");
const Company = require("../models/companyModel");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/", protect, async(req, res) => {
    try {
        if (req.user.role !== "student") {
            return res.status(403).json({
                message: "Only students can apply"
            });
        }

        const { companyId } = req.body;

        const company = await Company.findById(companyId);

        if (!company) {
            return res.status(404).json({
                message: "Company not found"
            });
        }

        if (company.deadline < new Date()) {
            return res.status(400).json({
                message: "Application deadline passed"
            });
        }

        const application = await Application.create({
            user: req.user.id,
            company: companyId
        });

        res.status(201).json(application);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Already applied"
            });
        }

        res.status(400).json({ message: "Application failed" });
    }
});

router.get("/my", protect, async(req, res) => {
    try {
        const applications = await Application.find({
            user: req.user.id
        }).populate("company");

        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch applications" });
    }
});

router.patch("/:id/status", protect, adminOnly, async(req, res) => {
    try {
        const application = await Application.findByIdAndUpdate(
            req.params.id, { status: req.body.status }, { returnDocument: "after", runValidators: true }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json(application);
    } catch (error) {
        res.status(400).json({
            message: "Invalid application ID or status"
        });
    }
});

router.delete("/:id", protect, async(req, res) => {
    try {
        const application = await Application.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application withdrawn successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid application ID"
        });
    }
});

router.get("/", protect, adminOnly, async(req, res) => {
    try {
        const applications = await Application.find()
            .populate("user", "email role")
            .populate("company");

        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch applications"
        });
    }
});

module.exports = router;