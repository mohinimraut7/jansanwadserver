const express = require("express");
const auth = require("../middlewares/auth");
const { getSubjectLogs } = require("../controllers/subjectLog");

const router = express.Router();

router.get("/subjectLogs/:meetingId/:subjectId", auth, getSubjectLogs);

module.exports = router;
