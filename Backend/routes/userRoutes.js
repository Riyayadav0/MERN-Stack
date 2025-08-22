const express = require('express')

const router = express.Router()

//localhost:8000/user
// router.get('/' , (req , res)=>{
//     res.send("User Default Page...")
// })

const{userDefault, userHome} = require('../controllers/userController')
router.get('/',userDefault)


router.get('/home',userHome)


router.post("/task", async(req,res)=>{
    const task = new Task(req.body);
    await task.save()
})

router.get('/task', async(req, res)=>{
    const tasks = await Task.find();
    res.json(tasks)
})




//localhost:8000/user/home
// router.get('/home' , (req , res)=>{
//     res.send("User Home Page...")
// })

module.exports = router