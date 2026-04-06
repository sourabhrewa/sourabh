import React from 'react'
import Navigationbar from '../component/navbar/Navigationbar'
import Footer from '../component/footer/Footer'
import Cardskill from '../component/skills/Cardskill'
import Carousels from '../component/carousels/Carousels'
function Skills() {
  return (
   <>
    <Navigationbar/>
    <Carousels/>
    <Cardskill/>
    <Footer/>
   </>
  )
}

export default Skills