import React, {useEffect, useState} from "react";
import axios from "axios";
import { Grid, CircularProgress } from "@mui/material";
import ProductCard from "./ProductCart";

function ProductList({onViewDetails, onAddToCart}) {
    const [products, setProducts]=useState([]);
    const [loading, setLoading]=useState(true);

    useEffect(()=>{
        axios.get("https://fakestoreapi.com/products").then((res)=>{
            setProducts(res.data);
            setLoading(false);
        }).catch((err)=>{
            console.error(err);
            setLoading(false);
        });
    },[]);

    if (loading){
        return(
            <Grid container justifyContent="center" style={{marginTop:50}}>
                <CircularProgress />
            </Grid>
        );
    }

    return(
        <Grid container spacing={2} style={{padding:20}}>
            {products.map((product)=>(
                <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                    <ProductCard
                    product={product}
                    onViewDetails={onViewDetails}
                    onAddToCart={onAddToCart} />
                    </Grid>
            ))}
        </Grid>
    );
}

export default ProductList;