require("dotenv").config()
const express=require("express")
const connectDB=require("./config/db")
const authRoutes=require("./routes/authroutes")
const session=require("express-session")
const app=express()

connectDB()

app.use(express.json())
app.use(
    session({
        secret:process.env.JWT_SECRET,
        resave:false,
        saveUninitialized:false
    })
)

app.use("/api/auth", authRoutes)
const PORT=process.env.PORT||5000

app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})
