const express=require('express')
const usercontroller=require('../controllers/usercontroller')
const studentcontroller=require('../controllers/studentcontroller')
const jwtmiddleware=require('../middlewares/jwtmiddleware')
const multermiddle=require('../middlewares/multermiddleware')





const route=express.Router()

route.post('/reg',usercontroller.userregister)
route.post('/log',usercontroller.userlogin)
route.post('/addstudent',jwtmiddleware,multermiddle.single('image'),studentcontroller.addstudent)
route.get('/students',jwtmiddleware,studentcontroller.getstudents)
route.delete('/delstudent/:sid',jwtmiddleware,studentcontroller.deletestudent)
route.put('/updatestudent/:sid',jwtmiddleware,multermiddle.single('image'),studentcontroller.updatestudent)

module.exports=route