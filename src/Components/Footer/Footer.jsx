import React from "react";
import './Footer.css'
import footerlogo from '../Assets/logo_big.png'
import instagram from '../Assets/instagram_icon.png'
import pintester from '../Assets/pintester_icon.png'
import whatsapp from '../Assets/whatsapp_icon.png'
export default function Footer(){
    return(
        <div className="footer">
                <div className="footerlogo">
                    <img src={footerlogo} alt="" />
                    <p>RICHLOOK</p>

                </div>
                <ul className="footerlinks">
                    <li>Company</li>
                    <li>Products</li>
                    <li>Offices</li>
                    <li>About</li>
                    <li>Contact</li>

                </ul>
                <div className="footer-social">
                    <div className="footer-icon">
                       <img src={instagram} alt="" />
                    </div>
                    <div className="footer-icon">
                       <img src={pintester} alt="" />
                    </div>
                    <div className="footer-icon">
                       <img src={whatsapp} alt="" />
                    </div>
                </div>
                <div className="footercopyright">
                    <hr/>
                    <p>Copyright @2025 - All Rights Reserved.</p>
                </div>
        </div>
    )
}