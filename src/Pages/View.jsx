import { useEffect, useState } from "react";
import Header from "../Components/Header"
import {Button} from 'react-bootstrap';
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToWishList } from "../Redux/Slice/wishlistSlice";
import { addToCart } from "../Redux/Slice/cartSlice";


function View() {
  const{wishlist} = useSelector(state=>state.wishlistReducer)
  const cart = useSelector(state=>state.cartReducer)
  const dispatch = useDispatch();

  const {id} = useParams() // Returns an object of key/value-pairs of the dynamic params from the current URL that were matched by the routes
  // console.log(id);

  const [product,setProduct] = useState({})

  useEffect(()=>{
    const allProducts =  JSON.parse(localStorage.getItem("allProducts"))
    setProduct(allProducts.find(item=>item.id == id))
  },[])


   const handleWishlist = (product) =>{
      console.log(product);
  
      const existingProduct = wishlist.find(item => item.id == product.id)
         console.log(existingProduct);
  
        if(existingProduct){
          alert("Product already in wishlist");
        }
        else
        {
          dispatch(addToWishList(product));
          alert("Product added to wishlist");
        }
    }
  
  
    const handleCart = (product) =>{
      console.log(product);
  
      const existingProduct = cart.find(item => item.id == product.id)
         console.log(existingProduct);
  
        if(existingProduct){
          dispatch(addToCart(product));
          alert("Product already in cart");
        }
        else
        {
          dispatch(addToCart(product));
          alert("Product added to cart");
        }
    }
  
  // console.log(product);
  
  return (
    <>
      <Header/>
      <div style={{marginTop: "200px"}}>
        <div className="row w-100 container">

          <div className="col-lg-4 mt-5">
            <img src={product.thumbnail} alt="product image"/>
          </div>

          <div className="col-lg-2"></div>

          <div className="col-lg-6 mt-5">
             <p>Pid:{product.id}</p>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <h3>Price: <span className="text-danger">{product.price}</span></h3>
            <div className="d-flex justify-content-between">
              <Button className='btn btn-info' onClick={()=>handleWishlist(product)}><FaHeart className='text-danger' /> WishList</Button>
              <Button className='btn btn-info' onClick={()=>handleCart(product)}><FaCartShopping className='text-warning' /> Cart</Button>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default View
