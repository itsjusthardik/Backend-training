const express=require('express')
const connectDB=require('./config/db')
require("dotenv").config()

const app=express()

const productRoutes=require("./routes/productRoutes")
app.use(express.json())

//connect database 
connectDB()

app.get("/",(req,res)=>{
    res.send("API Running")
})
app.use("/products",productRoutes)

app.listen(5000,()=>{console.log("server is running on http://localhost:5000")})