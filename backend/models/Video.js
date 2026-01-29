const mongoose = require("mongoose")

const videoSchema = new mongoose.Schema({
  title: String,
  filename: String,
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  organizationId: String,
  status: {
    type: String,
    default: "uploaded"
  },
  sensitivity: {
    type: String,
    default: "pending"
  },
  progress: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("Video", videoSchema)
