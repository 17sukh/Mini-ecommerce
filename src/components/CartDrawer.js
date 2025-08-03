import React from "react";
import {
    Drawer,List,ListItem,ListItemText,IconButton,Typography,Box,Button
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import { useCart } from "../context/CartContext";

function CartDrawer({open,onClose}){
    const {cart, removeFromCart,addToCart,decreaseQuantity,totalPrice}=useCart();
    
    return(
        <Drawer anchor="right" open={open} onClose={onClose}>
            <Box width={300} padding={2}>
                <Typography variant="h6">Cart</Typography>
                <List>
                    {cart.map((item)=>(
                        <ListItem key={item.id} divider>
                            <ListItemText
                            primary={`${item.title} (x${item.quantity})`}
                            secondary={`$${(item.price*item.quantity).toFixed(2)}`}/>
                            <IconButton size="small" onClick={()=>decreaseQuantity(item.id)}>
                                <RemoveIcon fontSize="small"/>
                            </IconButton>
                            <IconButton size="small" onClick={()=>addToCart(item)}>
                                <AddIcon fontSize="small"/>
                            </IconButton>
                            <IconButton onClick={()=>removeFromCart(item.id)}>
                                <DeleteIcon/>
                            </IconButton>
                        </ListItem>
                    ))}
                </List>
                <Typography variant="subtitle1" style={{marginTop:10}}>
                    Total:${totalPrice.toFixed(2)}
                </Typography>
                <Button variant="contained" fullWidth style={{marginTop:10}}>
                    Checkout
                </Button>
            </Box>
        </Drawer>
    );
}

export default CartDrawer;