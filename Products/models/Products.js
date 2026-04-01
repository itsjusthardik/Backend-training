const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    productname:{
        type:String,
        required:[true,"Product Name is required"],
        minlength:[3,"Name must be at least 3 characters"]
    },
    category:{
        type:String,
        required:[true,"category is required"]
    },
    pieces:{
        type:Number,
        min:[1,"pieces must be at least 1"],
        max:[100,"pieces must be below 100"]
    }
})

module.exports = mongoose.model("Products", productSchema)