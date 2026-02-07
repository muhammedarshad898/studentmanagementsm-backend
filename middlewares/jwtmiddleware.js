const jwt=require('jsonwebtoken')

const jwtverificationmiddleware=(req,res,next)=>{
    try{
        const token=req.headers.authorization.split(" ")[1]

        const result=jwt.verify(token,process.env.secret_key)
        req.payload=result.userID

        next()

    }
   catch(err){
    console.log(err)
    res.status(400).json(err)
   }
}

module.exports=jwtverificationmiddleware