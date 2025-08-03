import React, {useState} from 'react';
import ProductList from './components/ProductList';
import ProductDetilsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import { CartProvider,useCart } from './context/CartContext';
import { AppBar,Toolbar,Typography,IconButton } from '@mui/material';
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";


function AppContent() {
  const [selectedProduct, setSelectedProduct]=useState(null);
  const [detailsOpen, setDetailsOpen]= useState(false);
  const [cartOpen,setCartOpen]=useState(false);
  const {addToCart,cart}=useCart();

  const handleViewDetails=(product)=>{
    setSelectedProduct(product);
    setDetailsOpen(true);
  };
  const handleCloseDetails=()=>{
    setDetailsOpen(false);
    setSelectedProduct(null);
  };

  return(
    <>
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" style={{flexGrow:1}}>
          Mini E-Commerce App
        </Typography>
        <IconButton color="inherit" onClick={()=>setCartOpen(true)}>
          <ShoppingCartIcon/>
          {cart.length >0 && (
          <span style={{marginLeft:4,background:"red",borderRadius:"50%",padding:"2px 6px",fontSize:"0.8rem"}}>{cart.length}</span>)}
        </IconButton>
      </Toolbar>
    </AppBar>
    
    <ProductList onViewDetails={handleViewDetails} onAddToCart={addToCart} />
    <ProductDetilsModal open={detailsOpen}
      onClose={handleCloseDetails}
      product={selectedProduct}/>
    <CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)}/>
    </>
  );
}

function App(){
  return(
    <CartProvider>
      <AppContent/>
    </CartProvider>
  );
}

export default App;
