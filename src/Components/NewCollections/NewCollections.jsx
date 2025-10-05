import React, { useEffect, useState } from "react";
import './NewCollections.css'
import Items from "../Items/Item";
import newcollections from '../Assets/new_collections'
export default function NewCollections(){
    return(
        <div className="new-collections">
             <h1>NEW COLLECTIONS</h1>
             <hr />
             <div className="collections">
               {newcollections.map((x,i)=>{
                return(
                    <Items keys={i} id={x.id} name={x.name} image={x.image} new_price={x.new_price} old_price={x.old_price}/>
                )
               })}
             </div>

        </div>
    )
}