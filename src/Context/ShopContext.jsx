import React, { createContext, useState } from "react";
import all_products from "../Components/Assets/all_product";

export const ShopContext = createContext(null);

const ShopContextprovider = (props) => {
  const getDefaultCart = () => {
    let cart = {};
    all_products.forEach((product) => {
      cart[product.id] = 0;
    });
    return cart;
  };

  const [cartitems, setcartitems] = useState(getDefaultCart());

  const addTocart = (itemid) => {
    setcartitems((prev) => ({ ...prev, [itemid]: prev[itemid] + 1 }));
  };

  const removeFromcart = (itemid) => {
    setcartitems((prev) => ({ ...prev, [itemid]: prev[itemid] - 1 }));
  };

  const getTotalAmount = () => {
    let totalAmount = 0;
    for (const item in cartitems) {
      if (cartitems[item] > 0) {
        const iteminfo = all_products.find(
          (product) => product.id === Number(item)
        );
        totalAmount += iteminfo.new_price * cartitems[item];
      }
    }
    return totalAmount;
  };

  const getTotalitem = () => {
    let totalitem = 0;
    for (const item in cartitems) {
      if (cartitems[item] > 0) totalitem += cartitems[item];
    }
    return totalitem;
  };

  const contextvalue = {
    all_products,
    cartitems,
    addTocart,
    removeFromcart,
    getTotalAmount,
    getTotalitem,
  };

  return (
    <ShopContext.Provider value={contextvalue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextprovider;
