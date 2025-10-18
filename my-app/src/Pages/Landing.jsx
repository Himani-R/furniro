import React from 'react'
import Hero from '../Local Components/Hero'
import Card from '../Local Components/Card'
import Product from "../Local Components/Product";
import Grid from "../Local Components/Grid";
import Footer from "../Global Components/Footer";
import Navbar from "../Global Components/Navbar";


function Landing() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Card/>
      <Product/>
      <Grid/>
      <Footer/>
    </div>
  )
}

export default Landing
