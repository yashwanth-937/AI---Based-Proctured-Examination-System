const mongoose = require("mongoose")

const ResultSchema = new mongoose.Schema({

studentEmail:String,
examCode:String,
score:Number,
cheatingLogs:[String]

})

module.exports = mongoose.model("Result",ResultSchema)