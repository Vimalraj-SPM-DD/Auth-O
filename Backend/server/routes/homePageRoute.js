const express = require("express")
const {getUserInfo,enableMfa,disableMfa}= require("../controllers/homepage")
const router = express.Router()
router.get("/info",getUserInfo)
router.post("/enableMFA",enableMfa)
router.post("/disableMFA",disableMfa)

module.exports = router