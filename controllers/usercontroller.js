const users=require('../models/usersmodel')
const jwt=require('jsonwebtoken')



exports.userregister=async(req,res)=>{

    try{
        const{username,password,email}=req.body
        if(!username||!password||!email){
            res.status(406).json('invalid input')
        }
        else{
            const existingEmail=await users.findOne({email})
            if (existingEmail){
                res.status(400).json("email is already used")
            }
            else{
                const newuser=new users({
                    email,username,password
                })
                await newuser.save()
                res.status(201).json(newuser)
            }
        }

    }
    catch(err){
        console.log(err)
        res.status(400).json(err)

    }
  
  
    
   
}

exports.userlogin=async(req,res)=>{
    try{
        const{email,password}=req.body
        const existinguser=await users.findOne({email,password})
        if(existinguser){
            // res.status(200).json(existinguser)
            const token=jwt.sign({userID:existinguser._id},process.env.secret_key)
            res.status(200).json({token,username:existinguser.username})
        }
        else{
            res.status(406).json("invalid email/password")
        }
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
  
}