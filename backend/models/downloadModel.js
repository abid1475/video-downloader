import mongoose from "mongoose";

const downloadSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    videoId: {
      type: String,
      required: true,
    },

    title: {
      type: String,
      default: "Unknown Video",
    },

    thumbnail: {
      type: String,
      default: "",
    },

    duration: {
      type: String,
      default: "",
    },

    videoUrl: {
      type: String,
      required: true,
    },

    format: {
      type: String,
      enum: ["mp4", "webm", "mp3"],
      default: "mp4",
    },

    quality: {
      type: String,
      default: "720p",
    },

    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

const Download = mongoose.model("Download", downloadSchema);

export default Download;
