require('dotenv').config()
const mongoose = require('mongoose')

const uri = process.env.MONGO_URI

const connectdb =async()=>{
    try{
        mongoose.connect(uri)
        console.log('MONGO DB Connected Successfully')
    }
    catch(e){
        console.log("error",e.message)

    }
}

module.exports = connectdb