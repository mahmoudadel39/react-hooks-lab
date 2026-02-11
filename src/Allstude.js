import React from "react";
import { Outlet, useParams, useSearchParams } from "react-router-dom";

const Allstude =()=>{
    // const student = useParams()
    // const sid = student.uu
    const [studentid ,setstudentid]=useSearchParams()
    const succeded = studentid.get("filter")==="success";


    return(
        <>
          {/* <h2>id number {sid} your degree is: <Outlet/></h2> */}
          <button onClick={()=>setstudentid({filter:"success"})}>Succeded</button>
          <button onClick={()=>setstudentid({filter:"faild"})}>Failed</button>
          {
            succeded ? (<div>You are Succeded</div>):(<div>You are Failed</div>)
          }
        </>
    )
}
export default Allstude;