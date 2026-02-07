const mongoose=require('mongoose')
const connection_string=process.env.connection_string
mongoose.connect(connection_string).then(res=>{
    console.log("server is connected to mongoDB")
}).catch(err=>{
    console.log(err)
    
})
    
