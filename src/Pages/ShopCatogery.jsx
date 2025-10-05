import React, { useContext } from "react";
import './Css/Shopcategory.css'
import { ShopContext } from "../Context/ShopContext";
import dropdown from '../Components/Assets/dropdown_icon.png'
import Items from "../Components/Items/Item"
const ShopCatogery=(props)=>{
    const {all_products}=useContext(ShopContext)
    return(
        <div className="shopcategory">
            <img src={props.banner} alt="" className="shopcategory-banner"/>
            <div className="shopcategory-index">
                <p>
                    <span>Showing 1-12</span>Out of 36 products
                </p>
                <div className="shopcategory-sort">
                    Sort by <img src={dropdown} alt="" />
                </div>
            </div>
            <div className="shopcategory-products">
                {all_products.map((x,i)=>{
                    if(props.category===x.category){
                        return (
                             <Items keys={i} id={x.id} name={x.name} image={x.image} new_price={x.new_price} old_price={x.old_price}/>
                                            
                        )
                    }
                    else{
                        return null;
                    }
                })}
            </div>
            <div className="shopcategory-loadmore">
                Explore More
            </div>

        </div>
    )
}
export default ShopCatogery;