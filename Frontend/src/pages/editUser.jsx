import axios from "axios"
import { useContext, useEffect,useState } from "react"
import { useParams } from "react-router-dom"
import { userContext } from "../context/globalContext"

function EditUser()
{
    const params = useParams()
    const [u, setUserData] = useState({})
    const [formData, setFormData] = useState({})
    const {header} = useContext(userContext)
    async function fetchUser()
    {
       const res = await axios.get(`http://localhost:8000/admin/editUser/${params.uid}`,header)
       setUserData(res.data.user)
       
    }

    useEffect(()=>{
            fetchUser()
        },[])


        function inpHandler(e)
        {
            setFormData({...formData, [e.target.name]:e.target.value})
        }

        async function formHandler(e)
        {
            e.preventDefault()            
            const res = await axios.patch(`http://localhost:8000/admin/editUser/${params.uid}`,formData, header)

            if(res.data.msg)
                alert(res.data.msg)
        }

    return(
        <>
        <h1>Edit User Page</h1>
        <form onSubmit={formHandler}>
        <table className="table table-bordered table-info w-50 mx-auto mt-auto">
            <tbody>
                <tr>
                    <td>User Name</td>
                    <td><input type="text" name="unm" value={u.userName}/></td>
                </tr>
                <tr>
                    <td>Password</td>
                    <td><input type="text" name="pwd" defaultValue={u.password} onInput={inpHandler} /></td>
                </tr>
                <tr>
                    <td>Email Id</td>
                    <td><input type="email" name="mailId" defaultValue={u.emailId} onInput={inpHandler} /></td>
                </tr>
                <tr>
                    <td>
                        <input type="submit" name="subBtn" value='Update' />
                    </td>
                </tr>
            </tbody>
        </table>
        </form>
        </>
    )
}

export default EditUser