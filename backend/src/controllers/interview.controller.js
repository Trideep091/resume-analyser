const { PDFParse } = require("pdf-parse")
//const pdfPARSE = require("pdf-parse")
const generateInterviewReport = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")


async function generateInterviewReportController(req,res){
    
    const parser = new PDFParse({
        data: Uint8Array.from(req.file.buffer)
    })
    const resumeContent=await parser.getText()
    const {selfDescription, jobDescription} = req.body

    const InterviewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription, 
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...InterviewReportByAi
    })
    res.status(201).json({
        message: "Intervieew report generate succesfully"
    })
}
module.exports = {generateInterviewReportController}