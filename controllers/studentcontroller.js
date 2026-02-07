const students=require('../models/studentmodel')

exports.addstudent=async(req,res)=>{
    try{
        const {first_name,last_name,batch,phone}=req.body

const image=req.file.filename
const teacherID=req.payload
// console.log(data,image,teacherID)
const newStudent= new students({
    first_name,last_name,batch,phone,image,teacherID

})
await newStudent.save()
res.status(201).json(newStudent)

    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }






  

}

exports.getstudents=async(req,res)=>{
    try{
        const teacherID=req.payload
        const studentslist=await students.find({teacherID})
        res.status(200).json(studentslist)

    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }

   

}
exports.deletestudent=async(req,res)=>{
    try{
        const{sid}=req.params
    console.log(sid)
    const result=await students.findByIdAndDelete(sid)
   
    res.status(200).json("deleted")


    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }


}

exports.updatestudent=async(req,res)=>{
    try{
        const{sid}=req.params
        console.log(req.body)
        if(req.file){
           var image=req.file.filename
           var{first_name,last_name,batch,phone}=req.body
        }
        else{
            var{first_name,last_name,batch,phone,image}=req.body
        }
        const existing=await students.findById(sid)
        existing.first_name=first_name
        existing.last_name=last_name
        existing.batch=batch
        existing.phone=phone
        existing.image=image
        await existing.save()
        res.status(200).json(existing)
        

    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }

}