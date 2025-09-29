const mongoose = require("mongoose")
const peopleschema = new mongoose.Schema({
name:String,
email:String,
password:String,
role:String,
phoneNumber:Number
})
module.exports = mongoose.model("peopleUser",peopleschema)