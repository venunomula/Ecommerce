import React from "react";
import './RelatedProducts.css'
import dataproduct from '../Assets/data'
import Items from "../Items/Item";
export default function RelatedProducts(){
    return(
        <div className="relatedproducts">
             <h1>Related Products</h1>
             <hr />
             <div className="relatedproducts-item">
                   {dataproduct.map((x,i)=>{
                    return(
                        <Items keys={i} id={x.id} name={x.name} image={x.image} new_price={x.new_price} old_price={x.old_price}/>
                        
                    )
                   })}
             </div>
        </div>
    )
}