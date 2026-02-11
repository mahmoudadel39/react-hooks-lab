import { useEffect, useState } from "react"


const Usecustom=(url)=>{
     const [x,setx]= useState([])
     useEffect(()=>{
       fetch(url)
      .then(response => response.json())
      .then(json => setx(json))
     },[])
     return [x];
}
export default Usecustom;