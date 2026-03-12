/* const express=require("express")
const app=express()
const path=require("path")

const staticPath=path.join(__dirname,'public')

console.log(staticPath)
app.get("/",(req,res)=>{
    res.sendFile(`${staticPath}/index.html`)
})

app.get("/about",(req,res)=>{
    res.sendFile(`${staticPath}/about.html`)
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//==================== One Parameter =================

/* const express=require("express")
const app=express()
const path=require("path")
const staticPath=path.join(__dirname,'public')
app.get("/about",(req,res)=>{
    res.sendFile(`${staticPath}/about.html`)
})

app.get("/users/:id",(req,res)=>{
    const taskId=req.params.id
    res.json({
        Message:"Task Fetched",
        id:taskId
    })
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//================ Multi Parameter ============

/* const express=require("express")
const app=express()
const path=require("path")
const staticPath=path.join(__dirname,'public')
app.get("/conatct/:contactId/post/:postId",(req,res)=>{
    const {contactId, postId}=req.params
    res.json({
       contactId:contactId,
       postId:postId
    })
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000"))
 */
//============== validating parameter ==============

/* const express=require("express")
const app=express()
const path=require("path")
const staticPath=path.join(__dirname,'public')

app.get("/users/:userId",(req,res)=>{
    const userId=parseInt(req.params.userId)

    if(isNaN(userId))
    {
        return res.json({
            message:"Invaid Id"
        })
    }
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//============= Query Parameter =============

/* const express=require("express")
const app=express()
const path=require("path")
const staticPath=path.join(__dirname,'public')

app.get("/users/:userId",(req,res)=>{
    const userId=parseInt(req.params.userId)

    if(isNaN(userId))
    {
        return res.json({
            message:"Invaid Id"
        })
    }
})

app.get("/tasks",(req,res)=>{
    res.json(req.query)
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */

//============== Task Problem ==================

/* const express=require("express")
const app=express()
const path=require("path")
const staticPath=path.join(__dirname,'public')

app.get("/users/:userId",(req,res)=>{
    const userId=parseInt(req.params.userId)

    if(isNaN(userId))
    {
        return res.json({
            message:"Invalid Id"
        })
    }

    res.json({
        message: "User fetched",
        userId
    });
})

app.get("/tasks",(req,res)=>{
    const tasks=[
        {id:1,title:"task1",completed:true},
        {id:2,title:"task2",completed:true},
        {id:3,title:"task3",completed:false},
        {id:4,title:"task4",completed:true},
        {id:5,title:"task5",completed:false},
    ];
let filteredTasks=[...tasks]
if(req.query.completed)
{
    const isCompleted=req.query.completed==='true'
    filteredTasks=filteredTasks.filter((tasks)=> tasks.completed===isCompleted)
}
res.json(filteredTasks)
})
app.listen(5000,()=>console.log("server is running on http://localhost:5000")) */