const User=require("../models/User")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")

//Register
exports.register=async(req,res)=>{
   try{
     const{fullname,email,password}=req.body
     const userExists=await User.findOne({email})
     if(userExists)
     {
        return res.json({message:"User already exists"})
     }
     const hashPassword=await bcrypt.hash(password,10)
     const user=await User.create({
        fullname,
        email,
        password:hashPassword
     })
     res.json({
        message:"User registered Successfully",
        user
     })
   }
   catch(error)
   {
    res.json({error:error.message})
   }
}
//Login
exports.login=async(req,res)=>{
   try{
     const{email,password}=req.body
     const user=await User.findOne({email})
     if(!user)
     {
        return res.status(401).json({message:"Invalid credentials"})
     }
     const isPasswordValid=await bcrypt.compare(password,user.password)
     if(!isPasswordValid)
     {
        return res.status(401).json({message:"Invalid credentials"})
     }
     const token=jwt.sign({id:user._id,email:user.email},process.env.JWT_SECRET,{expiresIn:"7d"})
     res.cookie("token",token,{httpOnly:true,maxAge:7*24*60*60*1000})
     res.json({
        message:"Login successful",
        token,
        user
     })
   }
   catch(error)
   {
    res.status(500).json({error:error.message})
   }
}

//Logout
exports.logout=(req,res)=>{
   res.clearCookie("token")
   res.json({message:"Logout successful"})
}

//Get Profile
exports.getProfile=async(req,res)=>{
   try{
     const user=await User.findById(req.userId)
     if(!user)
     {
        return res.status(404).json({message:"User not found"})
     }
     res.json({user})
   }
   catch(error)
   {
    res.status(500).json({error:error.message})
   }
}