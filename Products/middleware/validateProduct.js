const Products = require("../models/Products")
const validateProducts=async(req,res,next)=>{
    try{
        if(!req.body || Object.keys(req.body).length === 0){
            return res.status(400).json({
                success:false,
                error:"Request body is empty"
            })
        }
        const products=new Products(req.body)
        await products.validate()
        next()
    }
    catch(error)
    {
        return res.status(400).json({
            success:false,
            message:"Validation failed",
            error:error.message || error
        })
    }
}
module.exports=validateProducts