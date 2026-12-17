const mongoose = require("mongoose");

// विषयावरील प्रत्येक बदलाची स्वतंत्र नोंद (फक्त नवीन नोंद होते, जुनी कधी बदलत नाही)
const subjectLogSchema = new mongoose.Schema(
  {
    meetingId: { type: mongoose.Schema.Types.ObjectId, ref: "Meeting", required: true },
    subjectId: { type: String, required: true },
    action: {
      type: String,
      enum: ["created", "subjectName", "subjectType", "decisionInMeeting", "tagTo", "actionTaken"],
      required: true,
    },
    from: { type: [String], default: [] },
    to: { type: [String], default: [] },
    departmentName: { type: String, default: "" }, // बदल करणाऱ्याचा विभाग
    userName: { type: String, default: "" },
    role: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

subjectLogSchema.index({ meetingId: 1, subjectId: 1, createdAt: -1 });

module.exports = mongoose.model("SubjectLog", subjectLogSchema);
