import React from 'react'
import Navigationbar from '../component/navbar/Navigationbar'
import Profile from '../component/profile/Profile'
import Services from '../component/services/Services'
 import Footer from '../component/footer/Footer'

function Home() {
  return (
    <>
    <Navigationbar/>
    <Profile/>
    <Services/>
    <Footer/>
 
    </>
  )
}

export default Home