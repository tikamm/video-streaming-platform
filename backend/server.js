const express = require("express")
const cors = require("cors")
require("dotenv").config()
const path = require("path")
const http = require("http")

const connectDB = require("./config/db")

const authRoutes = require("./routes/authRoutes")
const videoRoutes = require("./routes/videoRoutes")

const app = express()
const server = http.createServer(app)

const { Server } = require("socket.io")

const io = new Server(server, {
  cors: {
    origin: "*"
  }
})

global.io = io

connectDB()

app.use(cors())
app.use(express.json())

app.use("/uploads", express.static(path.join(__dirname, "uploads")))

app.use("/api/auth", authRoutes)
app.use("/api/videos", videoRoutes)

app.get("/test", (req, res) => {
  res.sendFile(path.join(__dirname, "test.html"))
})

app.get("/upload", (req, res) => {
  res.sendFile(path.join(__dirname, "upload.html"))
})

app.get("/progress", (req, res) => {
  res.sendFile(path.join(__dirname, "progress.html"))
})

app.get("/library", (req, res) => {
  res.sendFile(path.join(__dirname, "library.html"))
})

app.get("/", (req, res) => {
  res.send("Backend running")
})

const PORT = 5000

server.listen(PORT, () => {
  console.log("Server running on port " + PORT)
})
