import React, { useEffect, useState } from "react";
import './Popular.css'
import data_product from "../Assets/data";
import Items from "../Items/Item";
export default function Popular(){
    return(
        <div className="popular">
           <h1>POPULAR IN WOMEN</h1>
           <hr />
           <div className="popular-item">
                {data_product.map((x,i)=>{
                    return(
                        <Items keys={i} id={x.id} name={x.name} image={x.image} new_price={x.new_price} old_price={x.old_price}/>
                    )
                })}

           </div>
        </div>
    )
}