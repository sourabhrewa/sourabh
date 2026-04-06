import React from 'react'
import './Footer.css'

import {
  FaPhone, FaGlobe, FaEnvelope, FaMapMarkerAlt,
    FaInstagram, FaTwitter, FaFacebook, FaLinkedin,FaGithub
 } from 'react-icons/fa';
 import { Link } from 'react-router-dom';

function Footer() {
  return (
    <>
      <footer className='footer container'>
        <div className='footer-left'>
          <h2 className='footer-title'>SOURABH SINGH</h2>
          <p className='footer-role'>MERN Stack Developer</p>
          <div className='footer-contact'>
            <p><FaPhone /> 8949712198</p>
            <p><FaGlobe /> www.website.com</p>
            <p><FaEnvelope /> sourabhsinghgsc@gmail.com</p>
            <p><FaMapMarkerAlt /> vill suti, Theonthar, Rewa, Madhya Pradesh</p>
          </div>
        </div>
        <div className='footer-navbar'>
          <nav>
            <Link to='/' className='footer-link'>Home</Link>
            <Link to='/about' className='footer-link'>About</Link>
            <Link to='/skills' className='footer-link'>Skills</Link>
            <Link to='/projects' className='footer-link'>Projects</Link>
            <Link to='/contacts' className='footer-link'>Contact</Link>
          </nav>
        </div>

        <div className='footer-right'>
    <div className="social-icons">
          <a href="https://www.instagram.com/mr.sourabh45/" target="_blank" rel="noopener noreferrer">
            <FaInstagram className='sicons' />
          </a>
          <a href="https://x.com/sourabhsin44760/" target="_blank" rel="noopener noreferrer">
            <FaTwitter className='sicons' />
          </a>
          <a href="https://www.facebook.com/Sourabh Singh/" target="_blank" rel="noopener noreferrer">
            <FaFacebook className='sicons' />
          </a>
          <a href="https://www.linkedin.com/in/sourabh-singh-3164933b9/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className='sicons' />
          </a>
          <a href="c" target="_blank" rel="noopener noreferrer">
            <FaGithub className='sicons' />
          </a>
        </div>
        </div>
        <div>
          <p>© {new Date().getFullYear()} Sourabh Singh. All rights reserved.</p>
        </div>

      </footer>

    </>
  )
}

export default Footer