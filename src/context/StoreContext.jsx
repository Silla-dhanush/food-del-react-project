import {  useState } from "react";
import { StoreContext } from "./StoreContext";
import { Food_List } from "../assets/assets";


const StoreContextProvider = (props) => {

    const [CartItems, setCartItems] = useState({}); 

    const addToCart = (itemId) => {
        if(!CartItems[itemId]){
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
        }else{
            setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId]+1 }));
        }

    }

    const RemoveFromCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 })); 
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for(const item in CartItems){
            let itemInfo = Food_List.find((product) => product._id === item);
            if(itemInfo) {
                totalAmount += itemInfo.price * CartItems[item];//amount of each price * quantity
            }
        }
        return totalAmount;
    }


    const contextValue = {
        Food_List,
        addToCart,
        RemoveFromCart,
        CartItems,
        getTotalCartAmount
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};


export default StoreContextProvider;