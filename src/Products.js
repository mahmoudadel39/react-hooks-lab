import React from "react";
import { Link, Outlet } from "react-router-dom";

const Products =()=>{
    return(
        <>
          <h1> we have maney different Products</h1>
          <nav className="nav2">
            <Link to={"toyota"}>Toyota</Link>
            <Link to={"volvo"}>Volvo</Link>
            <Link to={"mercedes"}>Mercedes</Link>
            
          </nav>
          <Outlet/>
        </>
    )
}
export default Products;