import { useGSAP } from '@gsap/react'
import { ImLocation2 } from "react-icons/im";
import { TfiEmail } from "react-icons/tfi";
import { PiPhoneDuotone } from "react-icons/pi";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";

export default function ContactPage() {


    return (
        <div className=''>
            <div className='w-[85%] m-auto  mb-0 rounded-3xl  md:block md:h-screen ' id='contact'  >
                <hr className='border-b-2 border-gray-200  w-[90%] ms-[10%]' />
                <p className='text-7xl px-28 text-center bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent font-bold italic p-3 md:inline-block my-10 md:my-0 '>Contact</p>
                <hr className='border-b-2 border-gray-200 my-1 w-[25%]' />
                <div className="grid md:grid-cols-2 gap-10 mt-16 px-6 md:px-16 pb-10">

                    {/* Left Side */}
                    <div
                        className="
                        bg-white/5
                        border border-white/10
                        backdrop-blur-xl
                        rounded-3xl
                        p-8
                        shadow-2xl
                        hover:scale-[1.02]
                        transition-all duration-500">
                        <p className="text-3xl font-bold text-white mb-8">
                            Get In Touch
                        </p>

                        <div className="space-y-6">

                            {/* Location */}
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-2xl bg-white/10 border border-white/10">
                                    <ImLocation2 className="text-2xl text-cyan-400" />
                                </div>

                                <div>
                                    <p className="text-gray-400 text-sm uppercase tracking-widest">
                                        Location
                                    </p>

                                    <p className="text-white text-lg font-medium mt-1">
                                        Kolkata, India
                                    </p>

                                    <p className="text-gray-300 text-sm leading-7 mt-2">
                                        Garia Station <br />
                                        Dr BR Ambedkar Road <br />
                                        700084
                                    </p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-2xl bg-white/10 border border-white/10">
                                    <PiPhoneDuotone className="text-2xl text-green-400" />
                                </div>

                                <div>
                                    <p className="text-gray-400 text-sm uppercase tracking-widest">
                                        Phone
                                    </p>

                                    <p className="text-white text-lg font-medium mt-1">
                                        +91 8001328027
                                    </p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-2xl bg-white/10 border border-white/10">
                                    <TfiEmail className="text-2xl text-red-400" />
                                </div>

                                <div>
                                    <p className="text-gray-400 text-sm uppercase tracking-widest">
                                        Email
                                    </p>

                                    <p className="text-white text-lg font-medium mt-1 break-all">
                                        surajit.dev.2001@gmail.com
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div
                        className="
                            bg-white/5
                            border border-white/10
                            backdrop-blur-xl
                            rounded-3xl
                            p-8
                            shadow-2xl
                            flex flex-col justify-center">
                        <p className="text-3xl font-bold text-white text-center mb-10">
                            Connect With Me
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

                            {/* Email */}
                            <a
                                href="mailto:surajit.dev.2001@gmail.com"
                                className="
                                    group
                                    bg-white/5
                                    border border-white/10
                                    rounded-2xl
                                    p-5
                                    flex flex-col items-center
                                    justify-center
                                    hover:bg-red-500/10
                                    transition-all duration-300">
                                <TfiEmail className="text-4xl text-white group-hover:text-red-400 transition-all duration-300" />
                                <p className="text-white mt-3 text-sm">Email</p>
                            </a>

                            {/* Github */}
                            <a
                                href="https://github.com/SurajitDolai"
                                target="_blank"
                                className="
                                    group
                                    bg-white/5
                                    border border-white/10
                                    rounded-2xl
                                    p-5
                                    flex flex-col items-center
                                    justify-center
                                    hover:bg-white/10
                                    transition-all duration-300">
                                <FaGithub className="text-4xl text-white transition-all duration-300" />
                                <p className="text-white mt-3 text-sm">GitHub</p>
                            </a>

                            {/* LinkedIn */}
                            <a
                                href="https://www.linkedin.com/in/surajit-dolai-282271321/"
                                target="_blank"
                                className="
                                        group
                                        bg-white/5
                                        border border-white/10
                                        rounded-2xl
                                        p-5
                                        flex flex-col items-center
                                        justify-center
                                        hover:bg-blue-500/10
                                        transition-all duration-300">
                                <FaLinkedin className="text-4xl text-white group-hover:text-blue-400 transition-all duration-300" />
                                <p className="text-white mt-3 text-sm">LinkedIn</p>
                            </a>

                            {/* Facebook */}
                            <a
                                href="#"
                                className="
                                    group
                                    bg-white/5
                                    border border-white/10
                                    rounded-2xl
                                    p-5
                                    flex flex-col items-center
                                    justify-center
                                    hover:bg-blue-500/10
                                    transition-all duration-300">
                                <FaFacebook className="text-4xl text-white group-hover:text-blue-400 transition-all duration-300" />
                                <p className="text-white mt-3 text-sm">Facebook</p>
                            </a>

                            {/* Instagram */}
                            <a
                                href="#"
                                className="
                                    group
                                    bg-white/5
                                    border border-white/10
                                    rounded-2xl
                                    p-5
                                    flex flex-col items-center
                                    justify-center
                                    hover:bg-pink-500/10
                                    transition-all duration-300">
                                <FaInstagramSquare className="text-4xl text-white group-hover:text-pink-400 transition-all duration-300" />
                                <p className="text-white mt-3 text-sm">Instagram</p>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-white/10 mt-10 py-0">
                    <div className="flex flex-col items-center gap-2 text-gray-400">

                        <p className="flex items-center gap-2 text-sm md:text-base">
                            <FaRegCopyright />
                            2026 Surajit. All rights reserved.
                        </p>

                        <p className="text-sm md:text-base">
                            Designed & Developed by Surajit Dolai
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
