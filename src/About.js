import React from "react";
import Usecustom from "./useCustom";


const About  = ()=>{
     const [t]= Usecustom('https://jsonplaceholder.typicode.com/todos');
    
     
     return (
        <>
         <div>
            About Us
            
         </div>
         <div>
            {
                t.map((e)=>{
                    return(
                        <p key={e.id}>{e.id} : {e.title}</p>
                    )
                })
            }
         </div>
        </>     
    )
    }
export default About;