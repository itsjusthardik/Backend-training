const User=require("../models/user")
exports.createUser=async(req,res)=>{
    try{
        const user=await User.create(req.body)
        res.json(user)
    }
    catch(err){
        res.json({error:err.message})
    }
}

//grt all users
exports.getUsers=async(req,res)=>{
    const users=await User.find()
    res.json(users)
}