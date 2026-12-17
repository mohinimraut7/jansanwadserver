const Meeting = require("../models/Meeting");
const { visibleFilter } = require("../utils/corporatorMeetings");
const { fileSize } = require("../utils/fileSize");

const FIELDS = "meetingNumber meetingType meetingDate meetingTime agendaFiles";

// GET /api/corporatorHome/meetings — corporator ला दिसणाऱ्या meetings (जुनी → नवीन)
const getMeetings = async (req, res) => {
  try {
    const data = await Meeting.find(visibleFilter(req.corporator))
      .select(FIELDS).sort({ meetingDate: 1, meetingTime: 1, createdAt: 1 }).lean();
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/corporatorHome/meetings/:id/agendaSizes — agenda files चे bytes
const getAgendaSizes = async (req, res) => {
  try {
    const meeting = await Meeting.findOne({ _id: req.params.id, ...visibleFilter(req.corporator) })
      .select("agendaFiles").lean();
    if (!meeting) return res.status(404).json({ success: false, message: "Meeting not found" });
    res.json({ success: true, data: await Promise.all(meeting.agendaFiles.map(fileSize)) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getMeetings, getAgendaSizes };
