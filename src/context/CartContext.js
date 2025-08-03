import React, {createContext,useReducer,useContext} from "react";

const CartContext=createContext();

const cartReducer=(state,action)=>{
    switch(action.type){
        case "ADD":
            const existing=state.find(item=>item.id===action.payload.id);
            if(existing){
                return state.map(item=>item.id===action.payload.id
                    ? {...item, quantity:item.quantity+1}:item
                );
            }
            return[...state,{...action.payload,quantity:1}];
        case "REMOVE":
            return state.filter(item=>item.id !==action.payload);
        case "DECREASE":
            return state.map(item=>
                item.id===action.payload
                ?{...item,quantity:Math.max(item.quantity-1,1)}:item
            );
        default:
            return state;    
    }
};

export const CartProvider=({childern})=>{
    const [cart,dispatch]=useReducer(cartReducer,[]);

    const addToCart=(product)=>dispatch({type:"ADD",payload:product});
    const removeFromCart=(id)=>dispatch({type:"REMOVE",payload:id});
    const decreaseQuantity=(id)=>dispatch({type:"DECREASE",payload:id});

    const totalPrice=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);

    return(
        <CartContext.Provider value={{cart,addToCart,removeFromCart,decreaseQuantity,totalPrice}}>
            {childern}
        </CartContext.Provider>
    );
};
export const useCart=()=>useContext(CartContext);