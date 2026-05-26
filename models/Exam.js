const mongoose = require("mongoose")

const QuestionSchema = new mongoose.Schema({
question:String,
option1:String,
option2:String,
option3:String,
option4:String,
correct:String
})

const SettingsSchema = new mongoose.Schema({

multiplePersons:Boolean,
phoneDetection:Boolean,
headTilt:Boolean,
tabSwitch:Boolean

})

const ExamSchema = new mongoose.Schema({

title:String,
code:String,
questions:[QuestionSchema],
settings:SettingsSchema

})

module.exports = mongoose.model("Exam",ExamSchema)