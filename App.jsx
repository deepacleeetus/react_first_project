import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Header from './components/Header'
import Cart from './components/Cart'
import Home from './components/Home'
import Products from './components/Products';
import Footer from './components/Footer'
import Price from './components/Price'

import 'bootstrap/dist/css/bootstrap.min.css';



function App() {
  const [count, setCount] = useState(0)
  

  return (
    <>
      <BrowserRouter>
        <Header />
       
          <Routes>
          <Route path="/" element={<Products />} />
           <Route path="/cart" element={<Cart />} />
            <Route path="/products" element={<Products />} />
          
          </Routes> 
              </BrowserRouter>
        <Footer/>

    </>
  )
}

export default App
