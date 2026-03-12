//========== MongoDB connection using Mongoose ==========
const express=require('express')
const app=express()
const mongoose=require('mongoose')

app.use(express.json())

const connectDB=async()=>{
    try{
         await mongoose.connect('mongodb://127.0.0.1:27017/test');
         console.log("connected")
    }
    catch(err)
    {
     console.log(err);
    }
}
connectDB();

//========schema -structre of your data

const productschema=new mongoose.Schema({
    title:String,
    category:String,
    price:Number,
    stock:Number,
    rating:Number,
    createdAt:{
        type:Date,
        default:Date.now
    }
})

//======== Model Creation ===========
/* 
const Product=mongoose.model("Product",productschema)
app.post("/products",async(req,res)=>{
    await Product.insertMany([
        {title:"Phone",category:"Electronics",price:500,stock:10,rating:4.5},
        {title:"Laptop",category:"Electronics",price:1200,stock:5,rating:4.8},
        {title:"Shoes",category:"Fashion",price:100,stock:20,rating:4.2},
        {title:"Watch",category:"Fashion",price:250,stock:15,rating:4},
    ])
    res.send("Data Insterted")
})

app.get("/products",async(req,res)=> {
    const products=await Product.find()
    res.json(products)
    
}) */

/* //$eq(equals to)
app.get("/products",async(req,res)=>{
    const products=await Product.find({price:{$eq:1200}})
    res.json(products)
})

//$ne(not equal)
app.get("/products",async(req,res)=>{
    const products=await Product.find({price:{$ne:1200}})
    res.json(products)
})

//$gt (greater then)
app.get("/products",async(req,res)=>{
    const products=await Product.find({price:{$gt:5000}})
    res.json(products)
})

//$gte(greater than or equals to)
app.get("/products",async(req,res)=>{
    const products=await Product.find({price:{$gte:5000}})
    res.json(products)
}) */
/* 

//$lt(less than )
app.get("/products",async(req,res)=>{
    const products=await Product.find({price:{$lt:500}})
    res.json(products)
})
 */

//$lte(less than or equal to)
/* app.get("/products",async(req,res)=>{
    const products=await Product.find({price:{$lte:500}})
    res.json(products)
}) */

//$in (match any in array)
/* app.get("/products",async(req,res)=>{
    const products=await Product.find({rating:{$in:[4.2,4.8]}})
    res.json(products)
}) */

//$nin (not in array)
/* app.get("/products",async(req,res)=>{
    const products=await Product.find({price:{$nin:5000}})
    res.json(products)
}) */

//Q1 : http://localhost:5000/products/search?minPrice=200
//find product with price greater than or equal to 200
/* app.get("/products/search",async(req,res)=>{
    const minPrice = req.query.minPrice;
    const products = await Product.find({price:{$gte:minPrice}})
    res.json(products)
})
 */
//http://localhost:5000/products/search?category=Fashion
//Find products with category Fashion
/* app.get("/products/search/category",async(req,res)=>{
    const category = req.query.category;
    const products = await Product.find({category:category})
    res.json(products)
})

app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//============= sorting in descending order =========================

/* app.get("/products",async(req,res)=>{
    const products=await Product.find().sort({price:-1})
    res.json(products)
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//====================== sorting in ascending order ====================

/* app.get("/products",async(req,res)=>{
    const products=await Product.find().sort({price:1})
    res.json(products)
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//============================ And operator ================

/* app.get("/products",async(req,res)=>{
    const products=await Product.find({$and:[
        {category:"Fashion"},
        {price:{$gt:200}}
    ]})
    res.json(products)
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */
 
//================================ Not Operator ===============

/* app.get("/products",async(req,res)=>{
    const products=await Product.find({rating:{$not:{$eq:4.5}}})   
    res.json(products)
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//========================= sort by id of MongoDB ==============

/* app.get("/products/:id",async(req,res)=>{
    try{
        const product=await Product.findById(req.params.id)
        if(!product)
        {
            return res.json({message:"Product not found"})
        }
        res.json(product)
    }
    catch(error)
    {
        res.json({error:error.message})
    }
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//=====================insert ========

/* app.get("/products/:id",async(req,res)=>{
    try{
        const product=await Product.findByIdAndUpdate(req.params.id,{price:1200,rating:4.8})
        if(!product)
        {
            return res.json({message:"Product not found"})
        }
        res.json({message:"Product updated"})
    }
    catch(error)
    {
        res.json({error:error.message})
    }
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000"))
 */

//=================== Delete ====================

/* app.get("/products/:id",async(req,res)=>{
    try{
        const product=await Product.findByIdAndDelete(req.params.id)
        if(!product)
        {
            return res.json({message:"Product not found"})
        }
        res.json({message:"Product Deleted"})
    }
    catch(error)
    {
        res.json({error:error.message})
    }
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000"))
 */

//===================== By title ==================

/* app.get("/products/:id",async(req,res)=>{
    try{
        const product=await Product.findByIdAndDelete(req.params.id).select(`title price`)
        if(!product)
        {
            return res.json({message:"Product not found"})
        }
        res.json({message:"Product Deleted"})
    }
    catch(error)
    {
        res.json({error:error.message})
    }
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//==================Exclude Field (use - to exclude fiels)==================

/* app.get("/products/:id",async(req,res)=>{
    try{
        const product=await Product.findByIdAndDelete(req.params.id).select(`-_id`)
        if(!product)
        {
            return res.json({message:"Product not found"})
        }
        res.json(product)
    }
    catch(error)
    {
        res.json({error:error.message})
    }
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000"))
 */

//=====================  Using projection Object ==================

/* app.get("/products/:id",async(req,res)=>{
    try{
        const product=await Product.findByIdAndDelete(req.params.id).select({category:1,title:1,_id:0})
        if(!product)
        {
            return res.json({message:"Product not found"})
        }
        res.json(product)
    }
    catch(error)
    {
        res.json({error:error.message})
    }
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//============= new record [Users]======================

const userSchema=mongoose.Schema({
    fullname:String,
    email:String,
    age:Number
})
const User=mongoose.model('User',userSchema)

app.post("/users",async(req,res)=>{
    await User.insertMany([
         {fullname:"Hari",email:"hari@mail.com",age:21},
         {fullname:"Kari",email:"Kari@mail.com",age:20},
         {fullname:"zari",email:"zari@mail.com",age:22},
         {fullname:"ari",email:"ari@mail.com",age:21},
         {fullname:"dari",email:"dari@mail.com",age:22},
         {fullname:"Pari",email:"Pari@mail.com",age:23},
         {fullname:"tari",email:"tari@mail.com",age:24},
         {fullname:"mari",email:"mari@mail.com",age:21},
         {fullname:"bari",email:"bari@mail.com",age:22},
         {fullname:"jari",email:"jari@mail.com",age:20},
         {fullname:"mitar",email:"mitar@mail.com",age:21},
         {fullname:"pitar",email:"pitar@mail.com",age:22},
         {fullname:"tittar",email:"tittar@mail.com",age:23},
         {fullname:"pavitar",email:"pavitar@mail.com",age:21},
         {fullname:"vishal",email:"vishal@mail.com",age:20},
         {fullname:"vishesh",email:"vishesh@mail.com",age:21},
         {fullname:"pravesh",email:"pravesh@mail.com",age:22},
         {fullname:"mahesh",email:"mahesh@mail.com",age:21},
         {fullname:"suresh",email:"suresh@mail.com",age:20},
         {fullname:"vijayesh",email:"vijayesh@mail.com",age:21},
         {fullname:"xari",email:"xari@mail.com",age:22},
         {fullname:"kerry",email:"kerry@mail.com",age:21},
    ])
     res.send("Data Insterted")
})


const postSchema=new mongoose.Schema({
    title:String,
    userId:mongoose.Schema.Types.ObjectId
})

const Post=mongoose.model('Post',postSchema)

app.post("/posts",async(req,res)=>{
    await Post.insertMany([
        {title:"nodejs",userId:"69a92a7cbc704e4216b90178"},
        {title:"MacOS",userId:"69a92a7cbc704e4216b90179"},
        {title:"MongoDB",userId:"69a92a7cbc704e4216b9017a"},
        {title:"reactJS",userId:"69a92a7cbc704e4216b9017b"},
        {title:"es6",userId:"69a92a7cbc704e4216b9017c"},
    ])
    res.send("Data Insterted")
})

app.get("/posts-with-users",async(req,res)=>{
    const data=await Post.aggregate([
        {
            $lookup:{
                from:"users",
                localField:"userId",
                foreignField:"_id",
                as:"userDetails"
            }
        },{
            $unwind:"$userDetails"
        }
    ])
    res.json(data)
})

app.listen(5000,()=>console.log("server is running on http://localhost:5000"))
//=============== limit record =================

/* app.get("/users",async(req,res)=>{
    try{
        const user=await User.find().limit(10)
        if(!user){
            return res.json({message:"Data not found"})
        }
        res.json(user)
    }
    catch(error)
    {
        res.json({error:error.message})
    }
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//06-MARCH-2026
//==============REGULAR EXPRESSION ================
//Students Data: now we have to perform $regex queries in this route:

//20 student's data inserted 
/* const Student=require('./models/studentDB');
const { get } = require('mongoose');
app.post('/add-studentData',async(req,res)=>{ //POST API(DATA INSERTION)
    try{
           const students = [
        { name: "Aman", age: 20, course: "Computer Science" },
        { name: "Rohit", age: 21, course: "Mechanical Engineering" },
        { name: "Neha", age: 19, course: "Electrical Engineering" },
        { name: "Ankit", age: 22, course: "Information Technology" },
        { name: "Priya", age: 20, course: "Civil Engineering" },
        { name: "Rahul", age: 23, course: "Computer Science" },
        { name: "Sneha", age: 21, course: "Data Science" },
        { name: "Vishal", age: 22, course: "Artificial Intelligence" },
        { name: "Naman", age: 20, course: "Computer Science" },
        { name: "Karan", age: 24, course: "Mechanical Engineering" },
        { name: "Pooja", age: 19, course: "Electrical Engineering" },
        { name: "Arjun", age: 23, course: "Cyber Security" },
        { name: "Riya", age: 20, course: "Information Technology" },
        { name: "Sahil", age: 22, course: "Data Science" },
        { name: "Komal", age: 21, course: "Civil Engineering" },
        { name: "Varun", age: 23, course: "Artificial Intelligence" },
        { name: "Nisha", age: 20, course: "Computer Science" },
        { name: "Deepak", age: 24, course: "Cyber Security" },
        { name: "Tanya", age: 19, course: "Data Science" },
        { name: "Mohit", age: 22, course: "Information Technology" }
        ];
        const result=await Student.insertMany(students)
        res.json({
            message:"20 students added successfully!!",
            data: result
        })


    }
    catch(error){
        res.status(500).json({error:error.message});
    }
}) */
// PERFORMING REGULAR EXPRESSION QUERIES :

/* //find students whose name start with "A"
app.get("/students/startA", async(req,res)=>{
    const students=await Student.find({
        name:{$regex:"^A", $options: "i"}  // ^A: means Name start with A
                                          // "i" : means case insensitive
    })
    res.json(students);
})
// check at: http://localhost:5000/students/startA
//---------------------------------------------------------
//find students whose name ends with "n"
app.get("/students/endn", async (req, res) => {
        const students = await Student.find({
            name:{$regex:"n$", $options:"i"} 
        });

        res.json(students);
    
});
//check at: http://localhost:5000/students/endn
//--------------------------------------------------------

//find the student whose name contains "an"
app.get("/students/containsAn", async(req,res)=>{
    const students=await Student.find({
        name: {$regex:"an",$options:"i"}
    })
    res.json(students);
})
//check at: http://localhost:5000/students/containsAn
//-----------------------------------------------------------

//find student NOT starting with "Na"
app.get("/students/notNa",async(req,res)=>{
    const students=await Student.find({
        name:{$not:{$regex:"^Na",$options:"i"}}
    })
    res.json(students);
})
// check at: http://localhost:5000/students/notNa
//------------------------------------------------------------

//find the student with only 5 letter names
app.get('/students/fiveletter', async(req,res)=>{
   const students= await Student.find({
     name:{$regex:"^.{5}$"}
   })
   res.json(students)
})
//check at: http://localhost:5000/students/fiveletter
//------------------------------------------------------------------

//get top 2 students
app.get("/students/top2", async(req,res)=>{
    const students=await Student.find().limit(2);
    res.json(students);


})
//check at: http://localhost:5000/students/top2
//------------------------------------------------------------------

//get students age>20 and course="Computer Science"
app.get("/students/cs20",async(req,res)=>{
    const students=await Student.find({
        age:{$gt:20},
        course:"Computer Science"
    })
    res.json(students);
})
//check at: http://localhost:5000/students/cs20
//-----------------------------------------------------------------

//list student skipping first 3

app.get("/students/skip3", async(req,res)=>{
    const students= await Student.find().skip(3);
    res.json(students);
})
// check at: http://localhost:5000/students/skip3
// -----------------------------------------------------------------

//list all student age is exactly 22 and 23.
app.get("/students/age22or23", async(req,res)=>{
    const students= await Student.find({
        age: {$in:[22,23]}
    })
     res.json(students);
})
//check at: http://localhost:5000/students/age22or23 */
//---------------------------------------------------------------- */

//================== Aggrigation of all ===================

const orderSchema=new mongoose.Schema({
    customer:String,
    product:String,
    price:Number,
    quantity:Number,
    status:String
})
const Order=mongoose.model("Order",orderSchema)
app.post("/order",async(req,res)=>{
    await Order.insertMany([
        {customer:"Rohan",product:"laptop",price:24000,quantity:1,status:"shipped"},
        {customer:"Sunil",product:"headphone",price:1400,quantity:2,status:"pending"},
        {customer:"Rahul",product:"keyboard",price:1000,quantity:3,status:"shipped"},
        {customer:"Ameesh",product:"Mouse",price:400,quantity:10,status:"pending"},
        {customer:"Sanjeev",product:"Speaker",price:10000,quantity:2,status:"shipped"},
    ])
    res.send("Data Inserted")
})

//--------- Match Funcion ------------

// app.get("/order",async(req,res)=>{
//     const order=await Order.aggregate([
//         {$match:{status:"shipped"}}
//     ])
//     res.json(order)
// })

//--------------- Group Function ---------

// app.get("/order",async(req,res)=>{
//     const order=await Order.aggregate([
//         {$group:{_id:"$customer",totalQuantity:{$sum:"$quantity"}}}
//     ])
//     res.json(order)
// })

//------------- project function ----------

// app.get("/order",async(req,res)=>{
//     const order=await Order.aggregate([
//         {$project:
//             {
//              customer:1,
//              price:1,
//              quantity:1,
//              Amount:{$multiply:["$price","$quantity"]}
//             }
//         }
//     ])
//     res.json(order)
// })

//------------ Add 18% tax -------------

// app.get("/order",async(req,res)=>{
//     const order=await Order.aggregate([
//         {$project:
//             {
//              customer:1,
//              price:1,
//              quantity:1,
//              Amount:{$multiply:["$price","$quantity"]},
//              totalWithTax:{$multiply:["$price","$quantity",1.18]}
//             }
//         }
//     ])
//     res.json(order)
// })

//--------------- Discount -----------

// app.get("/order",async(req,res)=>{
//     const order=await Order.aggregate([
//         {$project:
//             {
//              customer:1,
//              price:1,
//              quantity:1,
//              Amount:{$multiply:["$price","$quantity"]},
//              Discount:{$multiply:["$price","$quantity",0.10]},
//              Payment:{$subtract:[{$multiply:["$price","$quantity"]},{$multiply:["$price","$quantity",0.10]}]}
//             }
//         }
//     ])
//     res.json(order)
// })

//---------------------------------


app.get("/order",async(req,res)=>{
    const order=await Order.aggregate([
        {$match:{status:"shipped"}},
        {$project:
            {
             _id:0,
             customer:1,
             price:1,
             quantity:1,
             Amount:{$multiply:["$price","$quantity"]},
             Discount:{$multiply:["$price","$quantity",0.10]},
             Payment:{$subtract:[{$multiply:["$price","$quantity"]},{$multiply:["$price","$quantity",0.10]}]}
            }
        }
    ])
    res.json(order)
})

//-------- show top two  payments -----------



app.listen(5000,()=>console.log("server is running on http://localhost:5000"))