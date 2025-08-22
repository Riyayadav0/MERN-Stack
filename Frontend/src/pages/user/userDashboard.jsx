import {Link,Outlet} from 'react-router-dom'
import Navbar from '../../components/userNav'
function UserDashboard(){
    return(
        <>
        <Navbar/>
        <h1>Dashboard Component</h1>
        </>
    )
}

export default UserDashboard