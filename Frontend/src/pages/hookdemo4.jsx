import { createContext, useContext, useState } from "react"


// 1) Create Context

const UserNameContext = createContext()

function HookDemo4(){
    const [name, setName] = useState("Riya")
    
    return( 
        // 2) Provide Context
        <><UserNameContext.Provider value={{name, setName}}>
        <h1>Hook Demo 4</h1>
        {name}
        <CompA/>
        </UserNameContext.Provider>
        </>
    )
}

function CompA(){
    return(
        <>
        <h4>Comp A</h4>
        <CompB/>
        </>
    )
}

function CompB(){
    // 3) Use Context
    const {name, setName} = useContext(UserNameContext);
    
    return(
        <>
        <h4>Comp B</h4>
        Name: {name}
        <button onClick={()=>setName('Shiv')}>Change Name</button>
        </>
    )
}

export default HookDemo4