const express = require("express")
const {registerFunction}= require("../controllers/registerPage")
const router = express.Router()
router.post("/newuser",registerFunction)
module.exports = router