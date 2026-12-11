import Header from "../Components/Header"
import {Button, Card, Col, Row} from 'react-bootstrap';
import { FaTrashAlt } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { useSelector , useDispatch } from "react-redux";
import { removeWishlist } from "../Redux/Slice/wishlistSlice";
import { addToCart } from "../Redux/Slice/cartSlice";


function WishList() {
 const dispatch = useDispatch();
   const{wishlist} = useSelector(state=>state.wishlistReducer)

   const handleAddCart = (product)=>{
    dispatch(addToCart(product))
    dispatch(removeWishlist(product.id))
   }
  return (
    <>
      <Header/>
      <div style={{marginTop: "100px"}} className="container-fluid">

      <Row>
        { wishlist.length > 0 ? wishlist.map(product =>(
          <Col className="m-3">
        <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={product.thumbnail} />
      <Card.Body>
        <Card.Title>{product.title.slice(0,15)}...</Card.Title>
        <Card.Text>
          {product.description.slice(0,30)}...
        </Card.Text>
      <div className="d-flex justify-content-between ">
        <Button className='btn btn-light ' onClick = {()=>dispatch(removeWishlist(product.id))}><FaTrashAlt  className='text-danger' /> </Button>
        <Button className='btn btn-light' onClick = {()=>dispatch(handleAddCart(product))}><FaCartShopping className='text-warning' /> </Button>
      </div>
      </Card.Body>
    </Card>
    </Col>
          )) :
            <div className="text-center">
              <img src="https://www.krosfitsports.com/public/empty-cart.gif" alt=""/>
              <h1 className="text-danger mt-5">Your Wishlist is Empty</h1>
            </div>
          }
      </Row>
    </div>
    </>
  )
}

export default WishList
