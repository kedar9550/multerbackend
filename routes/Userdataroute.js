const express = require('express')

const route = express.Router()
const Userdatacontroller = require('../controllers/Userdatacontroller')
const upload = require('../middleware/uploadmiddleware')
const userIdMiddleware  = require('../middleware/useridmiddleware')

//route.post('/signup',upload.single('profileImage'),Userdatacontroller.newRegistration)
route.post('/reg',userIdMiddleware,upload.fields(
    [
    {name:'profileImage',maxCount:1},
    {name:"resume",maxCount:1
}]),Userdatacontroller.newRegistration)

route.get('/:userID',Userdatacontroller.getSingleUser)
route.get('/',Userdatacontroller.getalluserdata)
module.exports = route