const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    jobRole: {
        type: String,
        required: true
    },
    package: {
        type: Number,
        required: true
    },
    deadline: {
        type: Date,
        required: true
    }
});

module.exports = mongoose.model("Company", companySchema);