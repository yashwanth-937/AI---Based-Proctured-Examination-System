const express = require("express")
const router = express.Router()
const User = require("../models/User")
const bcrypt = require("bcryptjs")

// Register
router.post("/register", async (req, res) => {

    const { email, password, role } = req.body

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = new User({
        email,
        password: hashedPassword,
        role
    })

    await user.save()

    res.json({ message: "User registered" })
})

// Login
router.post("/login", async (req, res) => {

    const { email, password } = req.body

    const user = await User.findOne({ email })

    if (!user) return res.json({ message: "User not found" })

    const valid = await bcrypt.compare(password, user.password)

    if (!valid) return res.json({ message: "Wrong password" })

    res.json({ role: user.role })
})

module.exports = router