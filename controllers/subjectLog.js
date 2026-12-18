// const Meeting = require("../models/Meeting");
// const SubjectLog = require("../models/SubjectLog");
// const User = require("../models/user");
// const { isCorporatorRole } = require("../utils/roles");

// const FULL_ACCESS_ROLES = ["Super Admin", "Guardian Minister", "Mayor", "Admin"];

// // Subjects page वर जो विषय दिसतो त्याचाच log दिसतो (तोच role / department नियम)
// const canView = (user, meeting, subject) => {
//   if (FULL_ACCESS_ROLES.includes(user.role)) return true;
//   if (!isCorporatorRole(user.role)) return (subject.tagTo || []).includes(user.departmentName);
//   return meeting.meetingType === "Standing Committee"
//     ? Boolean(user.isStandingCommitteeMember)
//     : user.isGeneralBodyMember !== false;
// };

// // GET /api/subjectLogs/:meetingId/:subjectId — नवीन नोंद आधी
// const getSubjectLogs = async (req, res) => {
//   try {
//     const { meetingId, subjectId } = req.params;
//     const [user, meeting] = await Promise.all([
//       User.findById(req.user.id).lean(),
//       Meeting.findById(meetingId).select("meetingNumber meetingType subjects").lean(),
//     ]);
//     const subject = meeting?.subjects.find((s) => s.subjectId === subjectId);
//     if (!subject) return res.status(404).json({ success: false, message: "Subject not found" });
//     if (!user || !canView(user, meeting, subject)) {
//       return res.status(403).json({ success: false, message: "Access denied" });
//     }
//     const all = await SubjectLog.find({ meetingId, subjectId }).sort({ createdAt: -1, _id: -1 }).lean();
//     // विषय delete करून त्याच ID ने पुन्हा जोडला असेल तर जुन्या विषयाच्या नोंदी दाखवू नका
//     const start = all.find((log) => log.action === "created")?.createdAt;
//     const logs = start ? all.filter((log) => log.createdAt >= start) : all;
//     res.json({ success: true, data: { meetingNumber: meeting.meetingNumber, subject, logs } });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// module.exports = { getSubjectLogs };






const Meeting = require("../models/Meeting");
const SubjectLog = require("../models/SubjectLog");
const User = require("../models/user");
const { isCorporatorRole } = require("../utils/roles");
const { isMayorOrDeputy } = require("../utils/mayorRole");

const FULL_ACCESS_ROLES = ["Super Admin", "Guardian Minister", "Mayor", "Admin"];

// Meeting Department HO (उदा. @inw20) सर्व सभा हाताळतो → सर्व subjects चा log पाहू शकतो (फक्त पाहणे)
const MEETING_DEPARTMENTS = ["meeting department", "meeting department ho", "सभा विभाग", "सभा विभाग मु.का."];
const isMeetingDepartment = (user) =>
  MEETING_DEPARTMENTS.includes(String(user?.departmentName || "").trim().toLowerCase());

// Subjects page वर जो विषय दिसतो त्याचाच log दिसतो (तोच role / department नियम)
const canView = (user, meeting, subject) => {
  if (FULL_ACCESS_ROLES.includes(user.role)) return true;
  if (isMeetingDepartment(user)) return true;
  if (isMayorOrDeputy(user)) return true; // Mayor / Deputy Mayor → Activity Log दिसतो
  if (isCorporatorRole(user.role)) return false; // नगरसेवक → Subject Activity Log दाखवायचा नाही
  return (subject.tagTo || []).includes(user.departmentName);
};

// GET /api/subjectLogs/:meetingId/:subjectId — नवीन नोंद आधी
const getSubjectLogs = async (req, res) => {
  try {
    const { meetingId, subjectId } = req.params;
    const [user, meeting] = await Promise.all([
      User.findById(req.user.id).lean(),
      Meeting.findById(meetingId).select("meetingNumber meetingType subjects").lean(),
    ]);
    const subject = meeting?.subjects.find((s) => s.subjectId === subjectId);
    if (!subject) return res.status(404).json({ success: false, message: "Subject not found" });
    if (!user || !canView(user, meeting, subject)) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }
    const all = await SubjectLog.find({ meetingId, subjectId }).sort({ createdAt: -1, _id: -1 }).lean();
    // विषय delete करून त्याच ID ने पुन्हा जोडला असेल तर जुन्या विषयाच्या नोंदी दाखवू नका
    const start = all.find((log) => log.action === "created")?.createdAt;
    const logs = start ? all.filter((log) => log.createdAt >= start) : all;
    res.json({ success: true, data: { meetingNumber: meeting.meetingNumber, subject, logs } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getSubjectLogs };

