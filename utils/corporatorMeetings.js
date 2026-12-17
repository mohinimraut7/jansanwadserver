// Corporator ज्या सभेचा सदस्य नाही ती सभा वगळा (meetingController मधील नियमाप्रमाणेच)
const visibleFilter = (user) => {
  const hidden = [];
  if (user.isGeneralBodyMember === false) hidden.push("General Body");
  if (!user.isStandingCommitteeMember) hidden.push("Standing Committee");
  return { meetingDate: { $ne: null }, meetingType: { $nin: hidden } };
};

module.exports = { visibleFilter };
