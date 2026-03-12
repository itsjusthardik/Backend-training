const express=require('express')
const connectDB=require('./config/db')
require("dotenv").config()

const app=express()

const userRoutes=require("./routes/userRoutes")
app.use(express.json())

//connect database 
connectDB()

app.get("/",(req,res)=>{
    res.send("API Running")
})
app.use("/users",userRoutes)

app.listen(5000,()=>{console.log("server is running on http://localhost:5000")})