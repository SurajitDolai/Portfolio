import React, { useState } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';

export default function Navbar() {
    const [active, setActive] = useState("home");
    const menuItems = [
        { id: "home", label: "Home" },
        { id: "about", label: "About" },
        { id: "project", label: "Project" },
        { id: "education", label: "Education" },
        { id: "contact", label: "Contact" },
    ];

    return (
        <motion.nav initial={{ opacity: 0, y: -100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="sticky top-0 z-90 flex justify-end mb-2">
            <ul className="md:w-[42%] w-[70%] backdrop-blur-lg flex md:justify-center justify-around rounded-2xl ">

                {menuItems.map((item) => (
                    <li key={item.id} className="md:my-2 md:mx-2 relative group">

                          <span
                            className={`absolute left-0 top-[-8px] h-[2px] w-full bg-white 
                            scale-x-0 origin-left transition-transform duration-300
                            ${active === item.id
                                    ? "scale-x-100"
                                    : "group-hover:scale-x-100"
                                }`}
                        ></span>

                        <a
                            href={`#${item.id}`}
                            onClick={() => setActive(item.id)}
                            className={`md:text-[20px] text-[10px] font-bold md:px-5 md:py-1.5 transition-all duration-700 rounded-2xl
                            ${active === item.id
                                    ? "text-white bg-gray-800 "
                                    : "text-white"
                                }`}
                        >
                            {item.label}
                        </a>

                        <span
                            className={`absolute left-0 bottom-[-8px] h-[2px] w-full bg-white 
                            scale-x-0 origin-left transition-transform duration-300
                            ${active === item.id
                                    ? "scale-x-100"
                                    : "group-hover:scale-x-100"
                                }`}
                        ></span>

                    </li>
                ))}

            </ul>
        </motion.nav>
    )
}
