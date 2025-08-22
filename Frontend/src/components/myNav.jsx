import { useContext } from "react";
import {Link, useNavigate} from "react-router-dom"
import { userContext } from "../context/globalContext";
function Navbar(){
    const navigate = useNavigate();
    const {userName, logout}=useContext(userContext)
    const handleLogout = ()=>{
        logout()
    };

    return(
        <nav className="navbar navbar-expand-md bg-dark">
            <button className="navbar-toggler" data-toggle="collapse" data-target="#myNav">
                <span className="navbar-toggler-icon">

                </span>
            </button>
            <Link to="#" className="navbar-brand">
                {/* <img src="images/abc.jpg" alt="" style="width: 80px;"> */}
            </Link>

            <ul className="navbar-nav">

                    <li className="nav-item"><Link className="nav-link" to="/dash/home">Home</Link></li>

                    <li className="nav-item"><Link className="nav-link" to="/dash/about">About</Link></li>

                    <li className="nav-item dropdown">
                        
                        <Link className="nav-link dropdown-toggle" to="#" data-toggle="dropdown">Hook Demo</Link>
                        <div className="dropdown-menu">
                            <Link to="/hook1" className="dropdown-item" >Hook 1</Link>
                            <Link to="/hook2" className="dropdown-item">Hook 2</Link>
                            <Link to="/hook3" className="dropdown-item">Hook 3</Link>
                            <Link to="/hook4" className="dropdown-item">Hook 4</Link>


                        </div>
                    </li>
                    <li className="nav-item"><Link className="nav-link" to="/dash/add">Add User</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/dash/view">View User</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="#">Link 5</Link></li>
            </ul>

            <span className="navbar-text ml-auto">
                Welcome <b>{userName}</b> | <button onClick={handleLogout} className="btn btn-sm btn-warning">Logout</button>
            </span>
        </nav>


    )
}

export default Navbar