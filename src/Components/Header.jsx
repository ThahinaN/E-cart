
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { TbTruckDelivery } from "react-icons/tb";
import Form from 'react-bootstrap/Form';
import { FaHeart } from "react-icons/fa";
import Badge from 'react-bootstrap/Badge';
import { FaCartShopping } from "react-icons/fa6";
import { useDispatch , useSelector  } from 'react-redux';
import { searchProduct } from '../Redux/Slice/productSlice';
import{ useState , useEffect }from 'react';



function Header({insideHome}) {
  const dispatch = useDispatch();
  const{wishlist} = useSelector(state=>state.wishlistReducer)
   const cart = useSelector(state=>state.cartReducer)

  const[wishlistCount, setWishlistCount] = useState(0);
  const[cartCount, setCartCount] = useState(0);

  useEffect(()=>{
    setWishlistCount (wishlist.length),
    setCartCount (cart.length)
  },[wishlist, cart])

  return (
    <div >
       <Navbar expand="lg" className=" bg-info fixed-top">
      <Container >
        <Navbar.Brand >
         <Link to={'/'} style={{ textDecoration: 'none', fontSize: "30px", color: "yellow", fontWeight: "bold" }}>
         <TbTruckDelivery /> E-Cart
         </Link>
        
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
         { insideHome && 
          <Form.Control
            
            type="text"
            placeholder="Search..."
            className="ms-5 w-25"
            onChange={e =>dispatch(searchProduct(e.target.value.toLowerCase()))}
          />
         }

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-4">
            <Nav.Link className='btn btn-outline-light'>
              <Link to={'/wishlist'} style={{ textDecoration: 'none', color: "black" , fontWeight: "bold" }}>
              <FaHeart className='text-danger' />  WishList   <Badge bg="success rounded ms-2">{wishlistCount}</Badge></Link>
            </Nav.Link>

            <Nav.Link className='btn btn-outline-light'>
              <Link to={'/cart'} style={{ textDecoration: 'none', color: "black" , fontWeight: "bold" }}>
              <FaCartShopping className='text-warning' />  Cart   <Badge bg="success rounded ms-2">{cartCount}</Badge></Link>
            </Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header
