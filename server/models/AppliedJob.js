const mongoose = require("mongoose");

const appliedJobSchema = new mongoose.Schema({
  company: String,
  role: String,
  status: String,
  appliedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("AppliedJob", appliedJobSchema);