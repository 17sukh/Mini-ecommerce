import React from "react";
import {
    Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Typography, Button, Box, Rating
} from "@mui/material";

function ProductDetilsModal({ open,onClose,product}){
    if (!product) return null;

    return(
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>{product.title}</DialogTitle>
            <DialogContent>
                <Box display="flex" justifyContent="center">
                    <img src={product.image} alt={product.title} style={{maxHeight:200,objectFit:"contain"}} />
                </Box>
                <Typography variant="h6" style={{marginTop:10}}>
                    ${product.price}
                </Typography>
                <DialogContentText>{product.description}</DialogContentText>
                <Typography variant="subtitle2" style={{marginTop:10}}>
                    Category:{product.category}
                </Typography>
                <Box display="flex" alignItems="center">
                    <Typography variant="subtitle2">Rating:</Typography>
                    <Rating value={product.rating?.rate || 0} precision={0.1} readOnly style={{marginLeft:5}}/>
                    <Typography variant="body2" color="textSecondary" style={{marginLeft:5}}>
                        ({product.rating?.count} reviews)
                    </Typography>
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} variant="outlined">Close</Button>
            </DialogActions>
        </Dialog>
    );
}
export default ProductDetilsModal;