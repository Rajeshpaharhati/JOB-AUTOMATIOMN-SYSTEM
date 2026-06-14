const express = require("express");
const router = express.Router();

const {
  startAutomation,
  getAppliedJobs,
} = require("../controllers/jobController");

router.post("/apply", startAutomation);
router.get("/history", getAppliedJobs);

module.exports = router;