const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[ true, "Username already teken" ],
        required:true,
    },
    email:{
        type:String,
        unique:[ true, "account already exists with this email address"],
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

const userModel = mongoose.model("user",userSchema)

module.exports = userModel