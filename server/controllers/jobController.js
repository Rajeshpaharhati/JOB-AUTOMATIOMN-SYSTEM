const indeedBot = require("../automation/indeedBot");
const AppliedJob = require("../models/AppliedJob");

exports.startAutomation = async (req, res) => {
  try {
    const { keyword, resume } = req.body;

    const resumePath = `./uploads/${resume}`;

    await indeedBot(keyword, resumePath);

    res.json({
      success: true,
      msg: "Automation Started",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
};

exports.getAppliedJobs = async (req, res) => {
  try {
    const jobs = await AppliedJob.find();

    res.json({
      success: true,
      data: jobs,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
};