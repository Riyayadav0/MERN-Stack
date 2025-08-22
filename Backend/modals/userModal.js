const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
    taskTitle:{type:String },
    taskDesc:{type:String},
    status:{type:String, enum:["pending","complete","due"], default: 'due'},
    date:{type: Date , required : true , default : Date.now},
    priority:{type:String , enum:["low" , "medium","urgent"] , default:'medium'},
    endDate:{type:Date ,required: true, default: Date.now},
    // profilePic: {type:String}
})


const userModal = mongoose.model('task',taskSchema)
module.exports = userModal