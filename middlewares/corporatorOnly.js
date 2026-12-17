const User = require("../models/user");
const { isCorporatorRole } = require("../utils/roles");

// auth middleware नंतर वापरा. Role token वरून नाही, DB मधून तपासतो.
const corporatorOnly = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .select("role isGeneralBodyMember isStandingCommitteeMember").lean();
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
