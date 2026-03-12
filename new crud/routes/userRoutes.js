const express=require("express")
const router=express.Router()

const userController=require("../controllers/userControllers")
const validateUser=require("../middleware/validateUser")

router.post("/",validateUser,userController.createUser)

router.get("/",userController.getUsers)

module.exports=router

