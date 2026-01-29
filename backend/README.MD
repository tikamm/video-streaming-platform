Video Upload & Streaming Platform

A full-stack web application for uploading videos, processing them for sensitivity analysis, and streaming with real-time progress tracking.

 Features:

Video upload system

Secure local file storage

MongoDB metadata storage

Video streaming with HTTP range requests

Background video processing

Sensitivity classification (Safe / Flagged)

Real-time progress updates (Socket.io)

Video library dashboard

Filter by Safe / Flagged

Delete and download videos


 Tech Stack:
Backend

Node.js

Express.js

MongoDB (Mongoose)

Multer

Socket.io

Frontend

HTML

CSS

JavaScript

📁 Project Structure
backend/
 ├── models/
 ├── routes/
 ├── middleware/
 ├── services/
 ├── uploads/videos/
 ├── upload.html
 ├── progress.html
 ├── library.html
 ├── server.js
 └── package.json

🔄 Workflow
Upload Video
→ Processing
→ Sensitivity Analysis
→ Completed
→ Stream / Download / Delete

cd backend
npm install
npx nodemon server.js
