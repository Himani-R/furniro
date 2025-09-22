import React from 'react'
import Navbar from '../Global Components/Navbar'
import Hero from '../Local Components/Hero'
import Card from '../Local Components/Card'
import Product from "../Local Components/Product";
import Grid from "../Local Components/Grid";
function Landing() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Card/>
      <Product/>
      <Grid/>
    </div>
  )
}

export default Landing
