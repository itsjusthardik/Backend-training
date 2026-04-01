const express=require("express")
const router=express.Router()

const userController=require("../controllers/userControllers")
const validateUser=require("../middleware/validateUser")

router.post("/",validateUser,userController.createUser)

router.get("/",userController.getUsers)

router.get("/:id",userController.getUsers)

router.put("/:id",userController.updateUsers)

router.delete("/:id",userController.deleteUsers)

module.exports=router

