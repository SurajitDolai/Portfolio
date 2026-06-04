import React, { useEffect, useState } from 'react'


import { ImLocation2 } from "react-icons/im";
import { TfiEmail } from "react-icons/tfi";
import { PiPhoneDuotone } from "react-icons/pi";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";
import './App.css';
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './part/Navbar'
import First_home from './part/First_home';
import About from './part/About';
import TechStack from './part/TechStack';
import Project from './part/Project';
import Skiper31Demo2 from './part/Education';
import Education from './part/Education';
// import LiquidEther from './animate/LiquidEther';
// import ShinyText from './animate/ShinyText';
import ContactPage from './part/ContactPage';
import SectionTransition from './animate/SectionTransition';
gsap.registerPlugin(ScrollTrigger);


export default function Home() {
  //  work lenis 
  const lenis = new Lenis();
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // GSAP FUNCTION

  

  return (
    <div className='bg-black  m-0  p-0 pt-2' id='/' >

     
   
      {/* navbar */}
        <Navbar />

      {/* home page */}
      <SectionTransition>
            <First_home />
      </SectionTransition>
    

      {/* about me */}
      <SectionTransition>
            <About />
      </SectionTransition>
      {/* <About /> */}

      {/* tech stack */}
        <SectionTransition>
           <TechStack />
        </SectionTransition>

      {/* project details */} 
      <Project />
  

      {/* Education */}
        <SectionTransition>
      <Education />
      </SectionTransition>


      {/* Contact Details */}
      <SectionTransition>
        <ContactPage/>
      </SectionTransition>
     
    </div>
  )
}
