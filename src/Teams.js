import React  from "react";
import { useNavigate } from "react-router-dom";

const Teams = ()=>{
    const x = useNavigate()
    return(
        <>
          <h2>Our Team</h2>

          <button onClick={()=>x("/senior")}>Senior</button>

        </>
    )
}
export default Teams;