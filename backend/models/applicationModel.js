const mongoose = require("mongoose");

const interviewRoundSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  date: {
    type: Date,
    required: true,
  },
  result: {
    type: String,
    enum: ["Pending", "Passed", "Failed"],
    default: "Pending",
  },
  feedback: {
    type: String,
    default: "",
    maxlength: 2000,
  },
});

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Selected", "Rejected"],
      default: "Applied",
    },
    rounds: {
      type: [interviewRoundSchema],
      default: [],
    },
  },
  { timestamps: true },
);

applicationSchema.index({ user: 1, company: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);