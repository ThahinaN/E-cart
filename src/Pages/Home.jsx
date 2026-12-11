import {Button, Card, Col, Row} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaHeart } from "react-icons/fa";

import { FaCartShopping } from "react-icons/fa6";
import Header from '../Components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchProducts } from '../Redux/Slice/productSlice';
import Spinner from 'react-bootstrap/Spinner';
import { addToWishList } from '../Redux/Slice/wishlistSlice';
import { addToCart } from '../Redux/Slice/cartSlice';


function Home() {
  const dispatch = useDispatch();
  const{allProducts, loading} = useSelector((state)=>state.productReducer);
  const{wishlist} = useSelector(state=>state.wishlistReducer)
  const cart = useSelector(state=>state.cartReducer)


  useEffect(()=>{
    dispatch(fetchProducts());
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
  // console.log(allProducts);
  return (
    <>
    <Header insideHome/>
    <div style={{marginTop: "100px"}} className="container-fluid">
      { loading ?<div className="text-center mt-5">
        
      <Spinner animation="border" variant="primary" />
      </div>
      :
      <Row>
        { allProducts?.map(product=>(
          <Col className="m-3">
        <Card style={{ width: '18rem' }}>
      <Link to={`/view/${product.id}`} >
      <Card.Img variant="top" src={product.thumbnail} />
      </Link>
      <Card.Body>
        <Card.Title className="text-warning">{product.title.slice(0,15)}...</Card.Title>
        <Card.Text>
          {product.description.slice(0,30)}...
        </Card.Text>
      <div className="d-flex justify-content-between ">
        <Button  className='btn btn-light rounded' onClick={()=>handleWishlist(product)}><FaHeart className='text-danger' /> WishList</Button>
        <Button className='btn btn-light rounded' onClick={()=>handleCart(product)}><FaCartShopping className='text-warning' /> Cart</Button>
      </div>
      </Card.Body>
    </Card>
    </Col>
        )) }
      </Row>}
    </div>
      
    </>
  )
}

export default Home
