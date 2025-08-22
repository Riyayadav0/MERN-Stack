import { useContext, useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import { userContext } from "../context/globalContext"

const imgCss={width:"30px" , height:"30px",borderRadius:"50%"}
 

function ViewUser()
{
    const [count , setCount ] = useState(0)
    const [u, setuserData ] = useState([])

    const { token, header } = useContext(userContext)
    async function fetchAllData(){
        const res = await axios.get("http://localhost:8000/admin/showUsers",header)
        console.log(res);
        setuserData(res.data.u);

        
    }
    useEffect(()=>{
        fetchAllData()
    },[])

    async function deleteUser(uid){
        if(confirm("Sure want to delete...")){
        const res = await axios.delete(`http://localhost:8000/admin/deleteUser/${uid}`,header)
        if(res.data.success){
            alert(res.data.msg)
            fetchAllData()
        }
        }
        
    }
    // useEffect(()=>{
    //     console.log("hi from useeffect");
        

    // },[ count ])
    return(
        <>
        <h1>
            View User Component
        </h1>

        { u.length > 0 && (
            <table className="table table-bordered table-info ">
                <thead>
                    <tr>
                        <th>Profile Picture</th>
                        <th> User Name</th>
                        <th>Email ID</th>
                        <th>Password</th>
                        <th>User Role</th>
                        <th>Active</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    { u.map((user)=>(
                        <tr>
                            <td><img style={imgCss} src={user.profilePic ? `http://localhost:8000/${user.profilePic}`:'/images/images1.png'} /></td>
                            <td>
                                { user.userName}
                            </td>
                            <td>
                                { user.emailId}
                            </td>
                            <td>
                                { user.password}
                            </td>
                            <td>
                                { user.hasRole}
                            </td>
                            <td className={user.isActive ?'text-success':'text-danger'}>
                                { user.isActive ? 'Active':'Inactive'}
                            </td>
                            <td>
                                <Link to={`/dash/edit/${user._id}`} className="btn btn-sm btn-outline-primary"> Edit </Link>
                            </td>
                            <td>
                                <button onClick={()=>deleteUser(user._id)} className="btn btn-sm btn-outline-danger">
                                    Delete

                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}


        {/* <h4>{ count }</h4>
        <button onClick={()=>setCount(count+1)}> Button</button> */}
        </>
    )
}
export default ViewUser