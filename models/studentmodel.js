const mongoose=require('mongoose')

const studentSchema=new mongoose.Schema({
    first_name:{
        type:String,
        required:true

    },
    last_name:{
        type:String,
        required:true

    },
    batch:{
        type:String,
        required:true

    },
    phone:{
        type:Number,
        required:true,
        unique:true

    },
    image:{
        type:String,
        required:true

    },
    teacherID:{
        type:String,
        required:true

    }
})

const students=mongoose.model('students',studentSchema)

module.exports=students