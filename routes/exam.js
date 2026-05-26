const express = require("express")
const router = express.Router()
const Exam = require("../models/Exam")

// Create exam
router.post("/create", async (req, res) => {

    const { title, code, questions, settings } = req.body

    const exam = new Exam({
        title,
        code,
        questions,
        settings
    })

    await exam.save()

    res.json({ message: "Exam created successfully" })

})

// Get exam using code
router.get("/:code", async (req, res) => {

    const exam = await Exam.findOne({ code: req.params.code })

    if(!exam){
        return res.json({ message: "Exam not found" })
    }

    res.json(exam)

})

module.exports = router