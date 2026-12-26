const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: true,
        maxlength: 80
    },
    title: {
        type: String,
        required: true,
        maxlength: 200
    },
    description: {
        type: String,
        required: true,
        maxlength: 1000
    },
    completed: {
        type: Boolean,
        default: false
    }
});

const preparationPlanSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },
    skillGaps: {
        type: [String],
        default: []
    },
    tasks: {
        type: [taskSchema],
        default: []
    }
}, { timestamps: true });

module.exports = mongoose.model(
    "PreparationPlan",
    preparationPlanSchema
);