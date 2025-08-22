const express = require('express')
const router = express.Router()
  const {adminDefault , adminHome , adminaddUser , showUsers, editUser , deleteUser} = require('../controllers/adminController')
const {verifyToken} = require('../middlewares/auth')


//localhost:8000/admin
// router.get('/', (req , res)=>{
//     res.send("Admin Default Page")
// })
// //localhost:8000/admin/home
// router.get('/home', (req , res)=>{
//     res.send("Admin Home Page")
// })


// const{adminDefault, adminHome} = require('../controllers/adminController')
// router.get('/',adminDefault)


// router.get('/home',adminHome)



router.get('/', adminDefault)
router.get('/home', adminHome)
router.get('/addUser', adminaddUser)
router.post('/addUser',adminaddUser)

router.get('/showUsers', showUsers)

//For Edit user data
router.get('/editUser/:uid', editUser)
// router.post('/editUser/:uid', editUser)
router.patch('/editUser/:uid', editUser)


router.delete('/deleteUser/:uid', deleteUser)

module.exports = router

