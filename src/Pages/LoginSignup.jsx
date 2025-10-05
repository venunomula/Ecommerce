import React, { useState } from "react";
import './Css/Loginsignup.css'
export default function LoginSignup(){
    const [state,setstate]=useState("Login")
  
    return(
        <div className="loginsignup">
            <div className="loginsignup-container">
            <h1>{state}</h1>
            <div className="loginsignup-fields">
               {state==="Sign Up"? <input type="text" name='username' placeholder="Your name"/>:<></>}
                <input type="email" name='email' placeholder="Email Id"/>
                <input type="password" name="password"  placeholder="Password"/>

            </div>
            <button onClick={()=>{
            }}>Continue</button>
            {state==="Sign Up"?<p className="loginsignup-login">Already have an account? <span onClick={()=>{setstate("Login")}}>Login here</span></p>:<p className="loginsignup-login">Create an account? <span onClick={()=>{setstate("Sign Up")}}>Click here</span></p>}
            
            <div className="loginsignup-agree">
                <input type="checkbox" name='' id='check' />
                <p>By continuing, i agree to the terms of use & privacy policy.</p>
            </div>
        </div>
        </div>
    )
}