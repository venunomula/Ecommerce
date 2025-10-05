import { BrowserRouter,Routes,Route } from 'react-router-dom';
import './App.css';
import Shop from './Pages/Shop';
import Navbar from './Components/Navbar/Navbar';
import ShopCatogery from './Pages/ShopCatogery';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import LoginSignup from './Pages/LoginSignup';
import Footer from './Components/Footer/Footer';
import mens_banner from './Components/Assets/banner_mens.png'
import womens_banner from './Components/Assets/banner_women.png'
import kids_banner from './Components/Assets/banner_kids.png'
function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/Ecommerce' element={<Shop/>}/>
        <Route path='/mens' element={<ShopCatogery banner={mens_banner} category="men"/>}/>
        <Route path='/womens' element={<ShopCatogery banner={womens_banner} category="women"/>}/>
        <Route path='/kids' element={<ShopCatogery banner={kids_banner} category="kid"/>}/>
        <Route path='/product' element={<Product/>}>
        <Route path=':productId' element={<Product/>}/>
        </Route>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/login' element={<LoginSignup/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
     
       
    </div>
  );
}

export default App;
