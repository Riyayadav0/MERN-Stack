const mongoose = require('mongoose')
const URI = 'mongodb://localhost:27017/riya_DB'
    //uniform resource identifier

    mongoose.connect(URI).then(()=>{
        console.log("Database Conneted Successfully.....");
        
    }).catch((err)=>
    {
        console.log("Error Occured" + err);
        
    })
    module.exports = mongoose