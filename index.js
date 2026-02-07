require('dotenv').config()

const express=require('express')
const cors=require('cors')
const route=require('./route/route')
require('./connection/db')
const schoolserver=express()
schoolserver.use(cors())
schoolserver.use(express.json())
schoolserver.use(route)
schoolserver.use('/uploads',express.static('./uploads'))
const PORT=3000 || process.env.PORT

schoolserver.listen(PORT,()=>{
    console.log("server is running at:",PORT)
})
schoolserver.get('/',(req,res)=>{
    res.send("<h1>school server is active</h1>")
})