const express=require("express")
const router=express.Router()
const authController=require('../controller/authController')
const {authMiddleware}=require("../middleware/authMiddleware")

router.post("/register", authController.register)
router.post("/login",authController.login)
router.get("/logout",authController.logout)

//protected route
router.get("/profile",authMiddleware,authController.getProfile)

module.exports=router