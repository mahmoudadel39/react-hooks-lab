import React from "react";
import { NavLink } from "react-router-dom";

const Header = ()=>{
    return (
        <>
         <nav className="nav1">
            <NavLink to={"/home"}>Home</NavLink>
            <NavLink to = {"/about"}>About us</NavLink>
            <NavLink to ={"/products"}>Products</NavLink>
            <NavLink to={"/teams"} >Teams</NavLink>
            <NavLink to={"/footer"}>Footer</NavLink>
            <NavLink to={"/students"}>Students</NavLink>
         </nav>
        </>
    )
}
export default Header;