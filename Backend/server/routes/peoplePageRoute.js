const express = require("express")
const {createPeople}=require("../controllers/peoplePage")
const router = express.Router()
router.post("/newPeople",createPeople)
module.exports = router