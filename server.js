const express = require("express")
const mongoose = require("mongoose")
const bodyParser = require("body-parser")
const cors = require("cors")

const authRoutes = require("./routes/auth")
const examRoutes = require("./routes/exam")
const resultRoutes=require("./routes/result")

const app = express()

app.use(cors())
app.use(bodyParser.json())
app.use(express.static("public"))

mongoose.connect("mongodb://127.0.0.1:27017/proctoringDB")

app.use("/api/auth", authRoutes)
app.use("/api/exam", examRoutes)
app.use("/api/result",resultRoutes)

app.listen(3000, () => {
    console.log("Server running on port 3000")
})