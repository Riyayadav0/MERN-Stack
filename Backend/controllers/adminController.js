const adminModal = require('../modals/adminModal')
const path = require('path')
const fs = require('fs')
const adminDefault = function(req , res){
    // res.send("Admin Default Controller")
    res.render('adminViews/default')

}

const adminHome = function(req , res){
    // res.send("Admin Home Controller")
    let userData = [
        {uid:1001 , unm:'Sachin' , gender:'Male'},
        {uid:1001 , unm:'Virat' , gender:'Male'},
        {uid:1001 , unm:'Rahul' , gender:'Male'},
        {uid:1001 , unm:'Yuvraj' , gender:'Male'}
    ]
    let userName = req.session.loginData
    console.log(userName);
    

    let isValid = false
    let fruits = ["Apple" , " Banana" , "Oranges" , "Grapes"]
    res.render('adminViews/home' , {isValid , fruits , userData})
}

const adminaddUser = async function(req,res){ 
    if(req.method === 'POST'){
        const {unm, pwd, mailId} = (req.fields);

        const file = req.files.profilePic;
        let filePath= "";

        if(file)
        {
            const uploadPath = path.join(__dirname, "../public", "uploads");

            if(!fs.existsSync(uploadPath)){
                fs.mkdirSync(uploadPath);
            }
        

        const newFileName = Date.now() + "_" + file.name;
        const fullFilePath = path.join(uploadPath, newFileName);

        fs.renameSync(file.path, fullFilePath);
        filePath = "/uploads/" + newFileName;
        }

        const user = new adminModal({
            userName : req.fields.unm,
            password : req.fields.pwd,
            emailId  : req.fields.mailId,
            profilePic : filePath

        })  
        let newUser = await user.save()
        // console.log(req.fields);;
       if(!newUser) {
         res.json({ msg: "user not added..." });
            }
         res.json({ msg: "user added successfully..." , newUser });
                            
    }  


}
//http://localhost:8000/admin/showUsers


  


const showUsers = async function(req , res){
    const u = await adminModal.find()
    res.json({ u })
   
    
}
const editUser = async function(req , res) {
    if(req.method==='PATCH'){
      const user =  await adminModal.findByIdAndUpdate(req.params.uid,{password:req.fields.pwd , emailId:req.fields.mailId},{new:true})
      res.json({ user ,msg:'Record Updated....'})

    }
    else{
    let id = req.params.uid
    const user = await adminModal.findById(id)
    // res.render('adminViews/editUser',{ user, msg:null})
      res.json({ user, msg:null})
    }
    
}
const deleteUser = async function(req , res) {
   await  adminModal.findByIdAndDelete(req.params.uid)
   res.json({success:true, msg:"Record Deleted Successfully.."})
    
}
module.exports = {adminDefault , adminHome , adminaddUser , showUsers , editUser , deleteUser}