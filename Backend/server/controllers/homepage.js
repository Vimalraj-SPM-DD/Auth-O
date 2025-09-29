const regModel = require("../models/registerModel")
const peopleModel = require("../models/peopleModel")
const { default: axios } = require("axios");
const {authORequest}= require("../controllers/registerPage")
const getUserInfo =async (req,res)=>{
    const useremail = req.query.useremail
    try {
        const SuperAdmin = await regModel.findOne({email:useremail})
        console.log(SuperAdmin,"check it 2")
        if(!SuperAdmin){
              const people = await peopleModel.findOne({email:useremail})
        console.log(people,"check it 2")
        if(!people) return res.status(404).json({message:"Data Not Found"})
        return res.status(200).json({message:"successfully Fetched",data:people})   

        }
        return res.status(200).json({message:"successfully Fetched",data:result})   
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const enableMfa = async(req,res)=>{
    const {userID}= req.body
    try {
     const result =   await authORequest("PATCH",`/users/${encodeURIComponent(userID)}`,{
            app_metadata:{
                mfaEnabled:true
            }
        })
        if(!result)  return res.status(400).json({message:"Failed to enable the MFA"})
        return res.status(200).json({message:"MFA enabled"})

    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal Server Error"})
    }
}
const disableMfa = async(req,res)=>{
        const {userID}= req.body

    try {
        const {data:enrollments} = await authORequest("GET",`/users/${encodeURIComponent(userID)}/enrollments`)
        console.log(enrollments,"check user enrollments")
         for(const enrollment of enrollments){
            await authORequest("DELETE",`/guardian/enrollments/${enrollment.id}`)
         }
    const result = await authORequest("PATCH",`/users/${encodeURIComponent(userID)}`,{
            app_metadata:{
                mfaEnabled:false
            }
         })
         console.log(result,"result for diable mfa")
    if(!result)  return res.status(400).json({message:"Failed to Disable the MFA"})
        return res.status(200).json({message:"MFA Disabled"})
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal Server Error"})
    }
}
module.exports = {getUserInfo,enableMfa,disableMfa,authORequest}