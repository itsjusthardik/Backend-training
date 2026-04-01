const express=require("express")
const router=express.Router()

const productController=require("../controllers/productController")
const validateProducts=require("../middleware/validateProduct")

router.post("/",validateProducts,productController.createProducts)

module.exports=router

