const express = require("express");
const Company = require("../models/companyModel");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const Application = require("../models/applicationModel");

const router = express.Router();

router.post("/", protect, adminOnly, async(req, res) => {
    try {
        const company = await Company.create(req.body);
        res.status(201).json(company);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get("/", protect, async(req, res) => {
    try {
        const companies = await Company.find();
        res.status(200).json(companies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put("/:id", protect, adminOnly, async(req, res) => {
    try {
        const company = await Company.findByIdAndUpdate(
            req.params.id,
            req.body, { returnDocument: "after", runValidators: true }
        );

        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }

        res.status(200).json(company);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", protect, adminOnly, async(req, res) => {
    try {
        const hasApplications = await Application.exists({
            company: req.params.id
        });

        if (hasApplications) {
            return res.status(409).json({
                message: "Company has existing applications"
            });
        }

        const company = await Company.findByIdAndDelete(req.params.id);

        if (!company) {
            return res.status(404).json({
                message: "Company not found"
            });
        }

        res.status(200).json({
            message: "Company deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid company ID"
        });
    }
});

module.exports = router;