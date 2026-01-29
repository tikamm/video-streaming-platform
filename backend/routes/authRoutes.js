const express = require("express")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/User")

const router = express.Router()

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body

    const existing = await User.findOne({ email })
    if (existing) return res.json("User already exists")

    const hashed = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashed,
      organizationId: email
    })

    res.json(user)
  } catch (err) {
    res.json("Registration error")
  }
})

router.post("/login", async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email })
  if (!user) return res.json("User not found")

  const match = await bcrypt.compare(password, user.password)
  if (!match) return res.json("Wrong password")

  const token = jwt.sign(
    { id: user._id, role: user.role, org: user.organizationId },
    "secret123"
  )

  res.json({ token })
})

module.exports = router
