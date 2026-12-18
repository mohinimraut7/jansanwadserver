// const mongoose = require("mongoose");

// const meetingSchema = new mongoose.Schema(
//   {
//     meetingNumber: {
//       type: String,
//       required: [true, "Meeting Number is required"],
//       trim: true,
//       unique: true,
//     },
//     meetingType: {
//       type: String,
//       required: [true, "Meeting Type is required"],
//       enum: ["General Body", "Standing Committee"],
//     },
//     meetingDate: {
//       type: Date,
//       default: null,
//     },
//     meetingTime: {
//       type: String,
//       trim: true,
//       default: null,
//     },
//     meetingAmpm: {
//       type: String,
//       enum: ["AM", "PM", null],
//       default: null,
//     },
//       agendaFiles: {
//       type: [String],
//       default: [],
//       validate: {
//         validator: (arr) => arr.length <= 12,
//         message: "Maximum 12 files allowed for agenda",
//       }
//     },
//     subjects: [
//   {
//     subjectId: { type: String, trim: true, default: null },
//     subjectType: {
//       type: String,
//       enum: ["General", "Administrative and Financial Approval", "Contract Approval", null],
//       default: null,
//     },
//     subjectName: { type: String, trim: true, default: null },
//       // ── 3 new fields ──────────────────────────────────────────
//     decisionInMeeting: {
//       type: String,
//       enum: ["Approved", "Rejected", "On-Hold", "Not Conducted", "Postponed", null],
//       default: null,
//     },
//      tagTo: [String],
//      actionTaken: { type: String, trim: true, default: null },
//   }
// ],

  
//     aiExtractedDecision: {
//       type: String,
//       trim: true,
//       default: null,
//     },
//     meetingRecording: {
//       type: String,   // store file path or URL of the recording
//       trim: true,
//       default: null,
//     },
//     meetingRecordingBlob: {
//   type: String,
//   trim: true,
//   default: null,
// },
//     // ─────────────────────────────────────────────────────────
//   },
//   {
//     timestamps: true, // createdAt, updatedAt auto
//   }
// );

// module.exports = mongoose.model("Meeting", meetingSchema);





const mongoose = require("mongoose");

const meetingSchema = new mongoose.Schema(
  {
    meetingNumber: {
      type: String,
      required: [true, "Meeting Number is required"],
      trim: true,
      unique: true,
    },
    meetingType: {
      type: String,
      required: [true, "Meeting Type is required"],
      enum: ["General Body", "Standing Committee"],
    },
    meetingDate: {
      type: Date,
      default: null,
    },
    meetingTime: {
      type: String,
      trim: true,
      default: null,
    },
    meetingAmpm: {
      type: String,
      enum: ["AM", "PM", null],
      default: null,
    },
      agendaFiles: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 12,
        message: "Maximum 12 files allowed for agenda",
      }
    },
    subjects: [
  {
    subjectId: { type: String, trim: true, default: null },
    subjectType: {
      type: String,
      enum: ["General", "Administrative and Financial Approval", "Contract Approval", null],
      default: null,
    },
    subjectName: { type: String, trim: true, default: null },
      // ── 3 new fields ──────────────────────────────────────────
    decisionInMeeting: {
      type: String,
      enum: ["Approved", "Rejected", "On-Hold", "Not Conducted", "Postponed", null],
      default: null,
    },
     tagTo: [String],
     actionTaken: { type: String, trim: true, default: null },
     // विषयाशी संबंधित PDF (meeting agenda सारखेच Cloudinary URLs)
     subjectFiles: { type: [String], default: [] },
  }
],

  
    aiExtractedDecision: {
      type: String,
      trim: true,
      default: null,
    },
    meetingRecording: {
      type: String,   // store file path or URL of the recording
      trim: true,
      default: null,
    },
    meetingRecordingBlob: {
  type: String,
  trim: true,
  default: null,
},
    // ─────────────────────────────────────────────────────────
  },
  {
    timestamps: true, // createdAt, updatedAt auto
  }
);

// ⚡ Indexes — meetings list, dashboard progress (role / department wise) fast करण्यासाठी
meetingSchema.index({ createdAt: -1 });
meetingSchema.index({ meetingType: 1, meetingDate: -1 });
meetingSchema.index({ "subjects.tagTo": 1 });

module.exports = mongoose.model("Meeting", meetingSchema);