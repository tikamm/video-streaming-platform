const Video = require("../models/Video")

const processVideo = async (videoId) => {
  let progress = 0

  const interval = setInterval(async () => {
    progress += 10

    await Video.findByIdAndUpdate(videoId, {
      progress,
      status: "processing"
    })

    global.io.emit("progress", {
      videoId,
      progress
    })

    if (progress >= 100) {
      clearInterval(interval)

      const safe = Math.random() > 0.3 ? "safe" : "flagged"

      await Video.findByIdAndUpdate(videoId, {
        progress: 100,
        status: "completed",
        sensitivity: safe
      })

      global.io.emit("completed", {
        videoId,
        sensitivity: safe
      })
    }
  }, 2000)
}

module.exports = processVideo
