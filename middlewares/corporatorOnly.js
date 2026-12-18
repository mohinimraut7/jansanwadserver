const User = require("../models/user");
const { isCorporatorRole } = require("../utils/roles");
const { isMayorOrDeputy } = require("../utils/mayorRole");

// Meeting Department HO (उदा. @inw20) सर्व सभा हाताळतो — त्यालाही Home Page च्या सर्व meetings (General Body + Standing Committee) दिसतात
const MEETING_DEPARTMENTS = ["meeting department", "meeting department ho", "सभा विभाग", "सभा विभाग मु.का."];
const isMeetingDepartment = (u) =>
  MEETING_DEPARTMENTS.includes(String(u?.departmentName || "").trim().toLowerCase());

// auth middleware नंतर वापरा. Role token वरून नाही, DB मधून तपासतो.
const corporatorOnly = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .select("role designation departmentName isGeneralBodyMember isStandingCommitteeMember").lean();
    // Mayor / Deputy Mayor → Home Page वर सर्व (General Body + Standing Committee) meetings, फक्त पाहण्यासाठी
    if (user && (isMeetingDepartment(user) || isMayorOrDeputy(user))) {
      req.corporator = { ...user, isGeneralBodyMember: true, isStandingCommitteeMember: true };
      return next();
    }
    if (!user || !isCorporatorRole(user.role)) {
      return res.status(403).json({ success: false, message: "Corporator access only ❌" });
    }
    req.corporator = user;
    next();
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = corporatorOnly;
