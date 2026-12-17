const jwt = require("jsonwebtoken");
const User = require("../models/user");
const SubjectLog = require("../models/SubjectLog");

const FIELDS = ["subjectName", "subjectType", "decisionInMeeting", "tagTo", "actionTaken"];
const toList = (value) => [value].flat().filter(Boolean).map(String);
const isSame = (a, b) => [...a].sort().join("|") === [...b].sort().join("|");

// बदल कोणी केला — login token वरून
const getActor = async (req) => {
  try {
    const { id } = jwt.verify(req.headers.authorization?.split(" ")[1], process.env.JWT_SECRET);
    const user = await User.findById(id).select("fullName userName role departmentName").lean();
    return { userName: user.fullName || user.userName, role: user.role, departmentName: user.departmentName };
  } catch {
    return {};
  }
};

const diffSubject = (before, after) => {
  const changes = FIELDS
    .map((action) => ({ action, from: toList(before?.[action]), to: toList(after[action]) }))
    .filter(({ from, to }) => !isSame(from, to));
  if (before) return changes;
  const details = changes.filter(({ action }) => !["subjectName", "subjectType"].includes(action));
  return [{ action: "created", from: [], to: [] }, ...details];
};

// subjectId दिला तर फक्त तोच विषय तपासतो. Log अयशस्वी झाला तरी मूळ update थांबत नाही.
const logSubjectChanges = async (req, meeting, beforeSubjects = [], subjectId = null) => {
  try {
    const old = new Map(beforeSubjects.map((s) => [s.subjectId, s]));
    const logs = meeting.toObject().subjects
      .filter((s) => s.subjectId && (!subjectId || s.subjectId === subjectId))
      .flatMap((s) => diffSubject(old.get(s.subjectId), s).map((change) => ({ ...change, subjectId: s.subjectId })));
    if (!logs.length) return;
    const actor = await getActor(req);
    await SubjectLog.insertMany(logs.map((log) => ({ ...log, ...actor, meetingId: meeting._id })));
  } catch (error) {
    console.error("Subject log save failed:", error.message);
  }
};

module.exports = { logSubjectChanges };
