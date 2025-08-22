import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {Route, Routes} from 'react-router-dom'
import Login from "./pages/login"
import Dashboard from './pages/dashboard'
import Home from './pages/home'
import About from './pages/about'
import AddUser from './pages/addUser'
import ViewUser from './pages/viewUser'
import RouteDemo from './pages/routedemo'
import HookDemo1 from './pages/hookdemo1'
import HookDemo2 from './pages/hookdemo2'
import EditUser from './pages/editUser'
import HookDemo3 from './pages/hookdemo3'
import HookDemo4 from './pages/hookdemo4'
import ProtectedRoutes from './context/protectedRoutes'
import UserDashboard from './pages/user/userDashboard'
import Task from './pages/user/task'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<Login/>}/>
          <Route path='/dash' element={
            <ProtectedRoutes userRole="admin">
              <Dashboard/>
            </ProtectedRoutes>
          } >
          
            <Route path='home' element={<Home/>} />
              <Route path='about' element={<About/>} />
              <Route path='add' element={<AddUser/>} />
              <Route path='view' element={<ViewUser/>} />
              <Route path='edit/:uid' element={<EditUser/>} />
        </Route>

        {/* User secured routes */}
        <Route path='/userDash' element={
            <ProtectedRoutes userRole="user">
              <UserDashboard/>
            </ProtectedRoutes>
          } >

        </Route>

        
        {/* ------------------ */}
          <Route path='/userDash/task' element={<Task/>}/>
          <Route path='/userDash/home' element={<Task/>}/>



        <Route path="/demo/:nm" element={<RouteDemo/>}/>

        <Route path='/hook1' element={<HookDemo1/>}></Route>
        <Route path='/hook2' element={<HookDemo2/>}></Route>
        <Route path='/hook3' element={<HookDemo3/>}></Route>
        <Route path='/hook4' element={<HookDemo4/>}></Route>

          


      </Routes>
    </>
  )
}

export default App
