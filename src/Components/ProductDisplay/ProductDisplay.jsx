import React, { useContext } from "react";
import './ProductDisplay.css'
import star from '../Assets/star_icon.png'
import stardull from '../Assets/star_dull_icon.png'
import { ShopContext } from "../../Context/ShopContext";
const  ProductDisplay=(props)=>{
    const {product}=props
    const {addTocart}=useContext(ShopContext)
    return(
        <div className="productdisplay">
           <div className="productdisplay-left">
                <div className="productdisplay-img-list">
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                </div>
                <div className="productdisplay-img">
                    <img src={product.image} alt="" className="productdisplay-main-img" />
                </div>

           </div>
           <div className="productdisplay-right">
                <h1>{product.name}</h1>
                <div className="productdisplay-right-star">
                    <img src={star} alt="" />
                    <img src={star} alt="" />
                    <img src={star} alt="" />
                    <img src={star} alt="" />
                    <img src={stardull} alt="" />
                    <p>(112)</p>
                </div>
                <div className="productdisplay-right-prices">
                   
                   
                     <div className="productdisplay-right-newprice">
                        ${product.new_price}
                    </div>
                     <div className="productdisplay-right-oldprice">
                        <strike>${product.old_price}</strike>
                    </div>
                </div>
                <div className="productdisplay-right-discription">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. In provident iste esse eaque atque nihil quisquam iusto, cum dicta laboriosam?
                </div>
                <div className="productdisplay-right-size">
                    <h1>Select Size</h1>
                    <div className="productdisplay-right-sizes">
                        <div>S</div>
                        <div>M</div>
                        <div>L</div>
                        <div>XL</div>
                        <div>XXL</div>
                    </div>
                </div>
                <button onClick={()=>{addTocart(product.id)}}>ADD TO CART</button>
                <p className="productdisplay-right-category">
                    <span>Category :</span>
                    Women,T-shirt,Crop Top
                </p>
                 <p className="productdisplay-right-category">
                    <span>Tags :</span>
                    Modern,Latest
                </p>
           </div>
        </div>
    )
}
export default  ProductDisplay