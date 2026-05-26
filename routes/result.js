const express=require("express")
const router=express.Router()

const Result=require("../models/Result")

router.post("/submit",async(req,res)=>{

const {studentEmail,examCode,score,cheatingLogs}=req.body

const result=new Result({

studentEmail,
examCode,
score,
cheatingLogs

})

await result.save()

res.json({message:"Result saved"})

})

router.get("/",async(req,res)=>{

const results=await Result.find()

res.json(results)

})

module.exports=router