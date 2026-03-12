/* const express=require('express')
const app=express()

app.get("/",(req,res)=>{
     res.send("API Working!!") 
})

app.listen(5000,()=>{
    console.log("server is running on http://localhost:5000")
}) */


//=================== Create operation ==================

/* const express=require('express')
const app=express()

app.get("/",(req,res)=>{
     res.send("API Working!!") 
})
app.use(express.json())
let products=[]
app.post('/products',(req,res)=>{
    const newProduct={
        id:products.length+1,
        title:req.body.title,
        price:req.body.price
    }
    products.push(newProduct)
    res.json(newProduct)
})

app.listen(5000,()=>{
    console.log("server is running on http://localhost:5000")
}) */

//=================== Read operation ==============

/* const express=require('express')
const app=express()

app.get("/",(req,res)=>{
     res.send("API Working!!") 
})
app.use(express.json())
let products=[]
app.post('/products',(req,res)=>{
    const newProduct={
        id:products.length+1,
        title:req.body.title,
        price:req.body.price
    }
    products.push(newProduct)
    res.json(newProduct)
})

app.get('/products',(req,res)=>{
    res.json(products)
})

app.listen(5000,()=>{
    console.log("server is running on http://localhost:5000")
}) */

//================ Finding rpoducts using Id ================

/* const express=require('express')
const app=express()

app.get("/",(req,res)=>{
     res.send("API Working!!") 
})
app.use(express.json())
let products=[]
app.post('/products',(req,res)=>{
    const newProduct={
        id:products.length+1,
        title:req.body.title,
        price:req.body.price
    }
    products.push(newProduct)
    res.json(newProduct)
})

app.get('/products',(req,res)=>{
    res.json(products)
})

app.get('/product/:id',(req,res)=>{
    const id=req.params.id
    const filteredProduct=products.find(p=>p.id==id)
    if(!filteredProduct)
    {
        return res.json({message:"Product not found!"})
    }
    res.json(filteredProduct)
})

app.listen(5000,()=>{
    console.log("server is running on http://localhost:5000")
})
 */

//============== update single product using the ID ===============

/* const express=require('express')
const app=express()

app.get("/",(req,res)=>{
     res.send("API Working!!") 
})
app.use(express.json())
let products=[]
app.post('/products',(req,res)=>{
    const newProduct={
        id:products.length+1,
        title:req.body.title,
        price:req.body.price
    }
    products.push(newProduct)
    res.json(newProduct)
})

app.get('/products',(req,res)=>{
    res.json(products)
})

app.get('/product/:id',(req,res)=>{
    const id=req.params.id
    const filteredProduct=products.find(p=>p.id==id)
    if(!filteredProduct)
    {
        return res.json({message:"Product not found!"})
    }
    res.json(filteredProduct)
})

app.put('/product/:id',(req,res)=>{
    const id=req.params.id
    const product=products.find(p=>p.id==id)
    if(!product)
    {
        return res.json({message:"Product not found"})
    }
    product.title=req.body.title
    product.price=req.body.price
    res.json(product)
})

app.listen(5000,()=>{
    console.log("server is running on http://localhost:5000")
}) */

//================ Delete Opertaion =========================
/* 
const express=require('express')
const app=express()

app.get("/",(req,res)=>{
     res.send("API Working!!") 
})
app.use(express.json())
let products=[]
app.post('/products',(req,res)=>{
    const newProduct={
        id:products.length+1,
        title:req.body.title,
        price:req.body.price
    }
    products.push(newProduct)
    res.json(newProduct)
})

app.get('/products',(req,res)=>{
    res.json(products)
})

app.get('/product/:id',(req,res)=>{
    const id=req.params.id
    const filteredProduct=products.find(p=>p.id==id)
    if(!filteredProduct)
    {
        return res.json({message:"Product not found!"})
    }
    res.json(filteredProduct)
})

app.put('/product/:id',(req,res)=>{
    const id=req.params.id
    const product=products.find(p=>p.id==id)
    if(!product)
    {
        return res.json({message:"Product not found"})
    }
    product.title=req.body.title
    product.price=req.body.price
    res.json(product)
})

app.delete('/product/:id',(req,res)=>{
    const id=req.params.id
    const productList=products.filter(p=>p.id!=id)
    res.json(productList)
})

app.listen(5000,()=>{
    console.log("server is running on http://localhost:5000")
})

 */