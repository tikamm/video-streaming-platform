const express = require("express")
const fs = require("fs")
const path = require("path")
const upload = require("../middleware/upload")
const Video = require("../models/Video")
const processVideo = require("../services/videoProcessor")
const mime = require("mime-types")

const router = express.Router()

router.post("/upload", upload.single("video"), async (req, res) => {
  const video = await Video.create({
    title: req.body.title,
    filename: req.file.filename,
    status: "uploaded",
    sensitivity: "pending",
    progress: 0
  })

  processVideo(video._id)

  res.json(video)
})

router.get("/list", async (req, res) => {
  const videos = await Video.find().sort({ createdAt: -1 })
  res.json(videos)
})

router.delete("/delete/:id", async (req, res) => {
  const video = await Video.findById(req.params.id)

  if (!video) return res.json({ message: "Not found" })

  const filePath = path.join(
    __dirname,
    "../uploads/videos",
    video.filename
  )

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath)
  }

  await Video.findByIdAndDelete(req.params.id)

  res.json({ message: "Deleted" })
})

router.get("/stream/:filename", (req, res) => {
  const videoPath = path.join(__dirname, "../uploads/videos", req.params.filename)

  if (!fs.existsSync(videoPath)) {
    return res.status(404).send("Video not found")
  }

  const stat = fs.statSync(videoPath)
  const fileSize = stat.size
  const range = req.headers.range
  const contentType = mime.lookup(videoPath)

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-")
    const start = parseInt(parts[0], 10)
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1

    const chunkSize = end - start + 1
    const file = fs.createReadStream(videoPath, { start, end })

    const headers = {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunkSize,
      "Content-Type": contentType
    }

    res.writeHead(206, headers)
    file.pipe(res)
  } else {
    const headers = {
      "Content-Length": fileSize,
      "Content-Type": contentType
    }

    res.writeHead(200, headers)
    fs.createReadStream(videoPath).pipe(res)
  }
})

module.exports = router
