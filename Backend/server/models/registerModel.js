const mongoose = require("mongoose")
let registeredUserSchema = new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    city:String,
    phoneNumber:Number,
    NoOfEmp:Number
})
module.exports = mongoose.model("registeredUser",registeredUserSchema)