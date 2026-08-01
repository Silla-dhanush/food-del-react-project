import React from "react";
import "./Cart.css";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { Food_List, RemoveFromCart, CartItems, getTotalCartAmount } = useContext(StoreContext);
  const navigate = useNavigate();
  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {Food_List.map((item) => {
          if (CartItems[item._id] > 0) {
            return (
              <div key={item._id}>
                <div className="cart-items-title cart-items-item">
                  <img src={item.image} alt="" className="cart-image-image" />
                  <p>{item.name}</p>
                  <p>$ {item.price}</p>
                  <p>{CartItems[item._id]}</p>
                  <p>{item.price * CartItems[item._id]}</p>
                  <p
                    className="remove-cart"
                    onClick={() => RemoveFromCart(item._id)}
                  >
                    x
                  </p>
                </div>
                <hr />
              </div>
            );
          } else {
            return null;
          }
        })}
        <div className="cart-bottom">
          <div className="cart-total">
            <h2>Total</h2>
            <div>
              <div className="cart-info">
                <p>Sub total</p>
                <p>${getTotalCartAmount()}</p>
              </div>
              <hr />
              <div className="cart-info">
                <p>Delivery fee</p>
                <p>${2}</p>
              </div>
              <hr />
              <div className="cart-info">
                <b>Total</b>
                <b>${getTotalCartAmount() + 2}</b>
              </div>
            </div>
            <button onClick={() => navigate('/Order')}>PROCEED TO ORDER</button>
          </div>
          <div className="cart-promo-code">
            <p>If you have promo code enter here</p>
            <div className="promo-code-input">
              <input type="text" placeholder="PROMO CODE" />
              <button>Apply</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
