import React, { useContext, useRef, useState } from "react";
import './Navbar.css'
import { Link } from "react-router-dom";
import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart_icon.png'
import { ShopContext } from "../../Context/ShopContext";

export default function Navbar(){
    const [menu,setmenu]=useState("shop")
    const {getTotalitem}=useContext(ShopContext)
    const menuref=useRef()
    const drop_toggle=(e)=>{
         menuref.current.classList.toggle('nav-menu-visibile');
         
    }
    return(
        <div className="navbar">
            <div className="navlogo">
                <img src={logo} alt="" />
                <p>RICHLOOK</p>
            </div>
           <i className="bi bi-list " onClick={drop_toggle}></i>
            <ul ref={menuref} className="navmenu">
                <li onClick={()=>{setmenu("shop")}}><Link to="/" style={{textDecoration:"none",color:"black"}}>Shop</Link>{menu==="shop"?<hr/>:<></>}</li>
                <li onClick={()=>{setmenu("mens")}}><Link to='/mens' style={{textDecoration:"none",color:"black"}}>Men</Link> {menu==="mens"?<hr/>:<></>} </li>
                <li onClick={()=>{setmenu("womens")}} ><Link to='/womens' style={{textDecoration:"none",color:"black"}}>Women</Link> {menu==="womens"?<hr/>:<></>}</li>
                <li onClick={()=>{setmenu("kids")}}><Link to='/kids' style={{textDecoration:"none",color:"black"}}>Kids</Link> {menu==="kids"?<hr/>:<></>}</li>
            </ul>
            <div className="nav-login">
                {localStorage.getItem('auth-token')?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}}>Logout</button>:<button><Link to='/login' style={{textDecoration:"none",color:"black"}}>Login</Link></button>}
          
                <Link to='/cart'><img src={cart_icon} alt="" /></Link>
                <div className="nav-cart-count">{getTotalitem()}</div>

            </div>
            
        </div>
    )
}