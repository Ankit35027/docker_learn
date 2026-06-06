const express = require("express")
const app = express()


app.get("/",(req,res)=>{
    res.json({msg:"hi"})
})
app.get("/admin",(req,res)=>{
    res.json([
        {
        name:"Ankit",
        Role:"admin",
        Salary:"75k"
        },
         {name:"Aman",
        Role:"admin",
        Salary:"65k"
        },
         {name:"Akshit",
        Role:"admin",
        Salary:"80k"
        }

    ])
})
app.listen(8080,()=>{
    console.log("everything works fine")
})