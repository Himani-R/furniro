import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from "./App.jsx";
import { BrowserRouter,Route, Routes } from 'react-router-dom'
import ShopPage from './Pages/ShopPage.jsx';
import Navbar from './Global Components/Navbar.jsx';
import Landing from './Pages/Landing.jsx';
createRoot(document.getElementById('root')).render(

  <StrictMode>
   
  <BrowserRouter>



  <Routes>
    <Route path='/' element={<Landing/>}/>

    <Route path='/ShopPage' element={<ShopPage/>}/>
  
    </Routes></BrowserRouter>
    </StrictMode>,
)
