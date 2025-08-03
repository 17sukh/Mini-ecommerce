import React from "react";
import { Card, CardMedia, CardContent, Typography, CardActions, Button} from "@mui/material";

function ProductCard({ product, onViewDetails, onAddToCart}){
    return(
        <Card>
            <CardMedia component="img"
            height="200"
            image={product.image}
            alt={product.title}
            style={{objectFit:"contain", padding:10,p:2,backgroundColor:"#f5f5f5"}}
            />
            <CardContent>
                <Typography variant="h6" noWrap>{product.title}</Typography>
                <Typography variant="body2" color="text.secondary">${product.price}</Typography>
            </CardContent>
            <CardActions>
                <Button size="small" onClick={()=>onViewDetails(product)}>View Details</Button>
                <Button size="small" variant="contained" onClick={()=>onAddToCart(product)}>
                    Add To Cart
                </Button>
            </CardActions>
        </Card>
    );
}

export default ProductCard;