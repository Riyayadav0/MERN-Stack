const express = require('express')
const cors = require('cors')
const formidable = require('express-formidable')
const db = require('./dbConn')
const jwt = require("jsonwebtoken");
const dotenv = require('dotenv')
const {verifyToken , SECRET_KEY} = require('./middlewares/auth')
const adminModal = require('./modals/adminModal')
const session = require('express-session')
const {IsUserValid, hasRole} = require('./middlewares/auth')
const app = express()
const HOST = 'localhost'
const PORT = process.env.PORT || 8000
app.use(cors())

app.use(formidable())
app.set("view engine", "ejs")
app.use(express.static('./public'))



app.use(session({
    secret:'mySecretKey',
    resave:false,
    saveUninitialized:false,
    cookie:{maxAge: 1000 * 60 * 60 , secure: false }
}))

//Import Routes of User
const userRoutes = require('./routes/userRoutes')
//localhost:8000/user
// app.use('/user',IsUserValid, hasRole('user') , userRoutes)

const adminRoutes= require('./routes/adminRoutes')
// app.use('/admin',IsUserValid, hasRole('admin'),adminRoutes )
app.use('/admin' , verifyToken,adminRoutes )



app.get('/login', (req,res)=>{
  

    res.render('login' , {msg : null})
})



app.post('/login',async (req,res)=>{

    const user =  await adminModal.findOne({emailId: req.fields.mailId})
    console.log(user);
    
   if(user){
    if(user.password === req.fields.pwd){
        const token = jwt.sign(
            {id: user._id , email:user.emailId},
            SECRET_KEY,
            {expiresIn:'1h'}
        );
        return res.json({success : true , message:" " , user , token})
       

    }
    else{
         return res.json({msg : 'Password Incorrect'})

    }
   }
   else{
    return res.json( {msg : 'Invalid UserId'})
   }
})

// clear cookie
app.get('/logOut', (req,res)=>{
  

   req.session.destroy((err)=>{

    res.clearCookie('connect.sid')
    res.redirect('/login')
   })
})

//localhost:8000

app.get('/' , (req , res)=>{
    // res.send("<h1>My First Express App....</h1>")
    let name='Khadija'
    let age = 20
    let msg = '<h2 align = "center">Hello Khadija </h2>'
    res.render('defaultPage',{ name , age , msg})
})
//localhost:8000/home

app.get('/home' , (req , res)=>{
    res.send("<h1>Welcome to Home Page....</h1>")
})


//localhost:8000/about

app.get('/about' , (req , res)=>{
    res.send("<h1>Welcome to About Page....</h1>")
})


//post method

app.post('/formData',(req , res)=>{
    res.send("Form Data Submitted...")
})










app.listen(PORT , HOST , (err)=>{
    if (err)
        console.log(err);
    else
        console.log(`Server Running at http://${HOST}:${PORT}`);
        
        
})
// console.log(app);

const taskRoutes = require("./routes/userRoutes")
app.use("/task", taskRoutes);