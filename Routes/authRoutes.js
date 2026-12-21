const express=require("express");
const { userRegistration, loginUser } = require("../controllers/authController");

const router=express.Router()

router.post("/signup",userRegistration)
router.post("/signin",loginUser)

module.exports=router