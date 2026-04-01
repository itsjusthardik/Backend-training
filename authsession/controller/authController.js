const User=require("../models/User")
const bcrypt=require("bcryptjs")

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
     req.session.userId=user._id
     req.session.email=user.email
     res.json({
        message:"Login successful",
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
   req.session.destroy((err)=>{
      if(err){
         return res.status(500).json({error:err.message})
      }
      res.json({message:"Logout successful"})
   })
}

//Get Profile
exports.getProfile=async(req,res)=>{
   try{
     const user=await User.findById(req.session.userId)
     if(!user)
     {
        return res.status(404).json({message:"User not found"})
     }
     res.json({user})
   }
   catch(error)
   {
    res.json({error:error.message})
   }
}