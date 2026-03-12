/* const math=require('./math')
console.log(math.add(10,20))
console.log(math.multiply(5,6))

===================== CRUD OPERATION =======================


================= CREATING THE FOLDER ==================

const { error } = require("console")
const fs=require("fs")
fs.mkdir('newfloder',(error)=>{
    if(error) throw error
    console.log('folder create')
})

================= WRITING THE FILE =====================

const fs=require("fs")
fs.writeFile("newFolder/example.txt",'Hello',(error)=>{
    if(error) throw error
    console.log('file written successfully')
})

================== READ THE FILE =======================

const fs=require("fs")
fs.readFile("newFolder/example.txt",'utf-8',(error,data)=>{
    if(error) throw error
    console.log(data)
})

=================== APPEND FILE =========================

const fs=require("fs")
fs.appendFile("newFolder/example.txt","\nNew Line Address",(error)=>{
    if(error) throw error
    console.log("content append")
})

=================== delete the file =====================

const fs=require("fs")
fs.unlink("newFolder/example.txt",(error)=>{
    if (error) throw error 
    console.log("file deleted")
})

=================== deleting the folder =================
const fs=require("fs")
fs.rmdir("newFolder",(error)=>{
    if(error) throw error 
    console.log("folder deleted")
})

============== Path module ===============================

const fs=require('fs')
const path=require('path')

const filePath=path.join(__dirname,'data','users.json')
console.log(filePath)

fs.readFile(filePath,'utf-8',(err,data)=>{
    if(err)
    {
       console.log(err)
       return
    }
    console.log(data)
})

=============== OS Module ===================

const os=require('os')
// //platform
console.log(`Platform : ${os.platform()}`)
// //architecture
console.log(`Architecture : ${os.arch()}`)
// CPU  Cores
console.log(`CPU cores : ${os.cpus().length}`)
//Total Memory (bits)
console.log(`Memory : ${os.totalmem()}`)
//Total Memory (GB)
console.log(`Total Memory : ${(os.totalmem()/(1024**3)).toFixed(2)}`)
//Free Memory (GB)
console.log(`Total Free Memory : ${(os.freemem()/(1024**3)).toFixed(2)}`)

============== System requirements ====================

const totalMemory=(os.totalmem()/(1024**3)).toFixed(2)
console.log(totalMemory)
if(totalMemory<16)
{
    console.log('System Does Not Meet the Minimun Requirements')
}
else
{
    console.log('system is Good to Run the Application')
} */

//=============== HTTP =====================

/* const http=require('http')
const server=http.createServer((req,res)=>{
    res.write("Welcome SARR!!")
    res.end()
})
server.listen(5000,()=>console.log("Server is Running on http://localhost:5000")) */

//============= Routing Multi Pages ============

/* const http=require('http')
const server=http.createServer((req,res)=>{
    if(req.url=='/')
    {
        res.end("Home Page")
    }
    if(req.url=='/about')
    {
        res.end("About Page")
    }
    if(req.url=='/contact')
    {
        res.end("Contact Page")
    }
    if(req.url=='/services')
    {
        res.end("Service Page")
    }
    else if(req.url=='/career')
    {
        res.end("careers Page")
    }
})
server.listen(5000,()=>console.log("Server is Running on http://localhost:5000")) 
 */

//============= Setting Response Header ========

/* const http=require('http')
const server=http.createServer((req,res)=>{
    res.writeHead(200,{'contant-type':'text/html'}) //used or sending the text data on the webpage 
    res.end("<h1>Namashkaar Mitroon</h1>")
})
server.listen(5000,()=>console.log("Server is Running on http://localhost:5000"))  */

//=============== for handing JSON response ========================

/* const http=require('http')
const server=http.createServer((req,res)=>{
    const data = {
    fullname: "admin",
    email: "admin@gmail.com"
    }
    res.writeHead(200,{'contant-type':'application/json'}) //used or sending the text data on the webpage 
    res.end(JSON.stringify(data))
})
server.listen(5000,()=>console.log("Server is Running on http://localhost:5000"))  */

//=============== Fetching Data from API ========================

/* const { application }=require('express')
const data=require('./api.json')
const http=require('http')
const server=http.createServer((req,res)=>{
    if(req.url=='/users')
    {
        res.writeHead(200,{'content-type':'application/json'})
        res.end(JSON.stringify(data))
    }
})
server.listen(5000,()=>{console.log("Server is Running on http://localhost:5000")}) */

//-------------------------------------

/* const fs=require('fs')
const http=require('http')
const server=http.createServer((req,res)=>{
    if(req.url==='/')
    {
         res.end("Home Page")
    }
    else if(req.url==='/users'){
        fs.readFile('api.json', 'utf-8',(error,jsondata)=>{
            if(error){
                console.log(error)
                return
            }
            res.end(jsondata)
        })
    }
})
server.listen(5000,()=>{console.log("Server is Running on http://localhost:5000")}) */