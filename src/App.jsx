
import './App.css'

import Footer from './Components/Footer'
import Home from './Pages/Home'
import WishList from './Pages/WishList'
import Cart from './Pages/Cart'
import View from './Pages/View'
import { Navigate, Routes, Route } from 'react-router-dom'

function App() {
  

  return (
    <>
   
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/wishlist' element={<WishList/>}/>
    <Route path='/cart' element={<Cart/>}/>
    <Route path='/view/:id' element={<View/>}/>
    {/* redirect to home according to invalid url */}
    <Route path='*' element={<Navigate to={'/'} />}/>

   </Routes>
   <Footer/>
    
     
      </>
  )
}

export default App
