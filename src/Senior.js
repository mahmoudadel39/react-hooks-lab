import React from "react";
import { useNavigate } from "react-router-dom";

const Senior = ()=>{
    const x = useNavigate()
    return(
        <>
         <h2>Mahoud</h2>
         <h2>Front end Reacts js</h2>
         <h2>Gharbya</h2>
         <button onClick={()=>x(-1)}>Go Back</button>
        </>
    )
}
export default Senior;