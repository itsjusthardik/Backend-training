const Products=require("../models/Products")
exports.createProducts=async(req,res)=>{
    try{
        const product=await Products.create(req.body)
        res.status(201).json({
            success:true,
            message:"Product created successfully",
            data:product
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            error:err.message
        })
    }
}
