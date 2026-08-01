import React from "react";
import "./FoodItem.css";
import assets from "../../assets/assets";

import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {

  
  const {RemoveFromCart,addToCart,CartItems} = useContext(StoreContext);

  return (
    <div className="food-item">
      <div className="food-item-list">
        <img className="food-item-image" src={image} alt="" />
        {!CartItems[id]
          ?<img className="add" onClick={() => addToCart(id) } src={assets.add_icon_white}/>
          :<div className="item-count">
            <img className="remove" onClick={() => RemoveFromCart(id) } src={assets.remove_icon_red}/>
            <p>{CartItems[id]}</p>
            <img className="plus" onClick={() => addToCart(id) } src={assets.add_icon_green}/>
          </div>
        }
      </div>
      <div className="food-item-info">
        <div className="food-item-ratings">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-item-description">{description}</p>
        <p className="food-item-price">$ {price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
