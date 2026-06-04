import myimage from '../../public/myimage.png';
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { motion } from "motion/react"
// import ShinyText from '../animate/ShinyText';

export default function About() {
    useGSAP(() => {
        const t = gsap.timeline();
        gsap.from('#description', {
            x: -600,
            duration: 2,
            delay: 1,
            opacity: 0,
            scrollTrigger: {
                trigger: '#description',
                scroller: 'body',
                start: 'top 80%',
                end: 'top 30%',
                scrub: 2,
            }
        })


        gsap.to('#myimage', {
            y: 50,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut',
            boxShadow: '0 0 20px 5px #9112BC',
        })
    })
    return (
        <div
    className="
    w-[92%]
    md:w-[85%]
    mx-auto
    min-h-screen
    py-20
    overflow-hidden
    relative
"
    id="about"
>

    {/* Background Glow */}
    <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-3xl rounded-full"></div>
    <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-500/10 blur-3xl rounded-full"></div>

    {/* Heading */}
    <div className="relative z-10">

        <div className="flex items-center gap-4 mb-5">
            <div className="h-[2px] w-20 bg-cyan-400"></div>

            <p
                className="
                text-4xl
                md:text-7xl
                font-bold
                italic
                bg-gradient-to-r
                from-white
                to-gray-500
                bg-clip-text
                text-transparent
            "
            >
                About
            </p>
        </div>

        {/* Main Section */}
        <section
            className="
            grid
            md:grid-cols-2
            gap-16
            items-center
            mt-16
        "
        >

            {/* IMAGE SIDE */}
            <motion.div
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false }}
                className="flex justify-center"
            >

                <div className="relative group">

                    {/* Animated Glow */}
                    <div
                        className="
                        absolute
                        inset-0
                        bg-cyan-500/20
                        blur-3xl
                        rounded-full
                        scale-110
                        group-hover:scale-125
                        transition-all
                        duration-700
                    "
                    ></div>

                    {/* Image Card */}
                    <div
                        className="
                        relative
                        w-[300px]
                        h-[360px]
                        md:w-[520px]
                        md:h-[600px]
                        rounded-[40px]
                        overflow-hidden
                        bg-white/5
                        border
                        border-white/10
                        backdrop-blur-2xl
                        shadow-[0_8px_32px_rgba(0,255,255,0.15)]
                        p-3
                    "
                    >

                        <div
                            className="
                            w-full
                            h-full
                            overflow-hidden
                            rounded-[30px]
                            bg-gradient-to-br
                            from-cyan-500/10
                            to-violet-500/10
                        "
                        >
                            <img
                                src="https://media.giphy.com/media/qgQUggAC3Pfv687qPC/giphy.gif"
                                alt="animated coding"
                                className="
                                w-full
                                h-full
                                object-cover
                                hover:scale-105
                                transition-all
                                duration-700
                            "
                            />
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* CONTENT SIDE */}
            <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false }}
                className="
                relative
                bg-white/5
                border
                border-white/10
                backdrop-blur-2xl
                rounded-[40px]
                p-8
                md:p-12
                overflow-hidden
                shadow-2xl
            "
            >

                {/* Card Glow */}
                <div className="absolute top-0 right-0 w-72 h-72 bg-violet-500/10 blur-3xl rounded-full"></div>

               <h1
    className="
    text-4xl
    md:text-6xl
    font-bold
    text-white
    leading-tight
    mt-5
"
>
    Passionate
    <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
        {" "}MERN Stack & Laravel
    </span>
    <br />
    Developer
</h1>

<div
    className="
    mt-8
    space-y-6
    text-gray-300
    leading-8
    text-[16px]
    md:text-lg
"
>
    <p>
        Hi, I’m
        <span className="text-white font-semibold">
            {" "}Surajit Dolai
        </span>
        {" "}— a passionate Full Stack Developer specializing in
        MERN Stack and Laravel development.
    </p>

    <p>
        I build modern, responsive, and scalable web applications
        using React.js, Node.js, Express.js, MongoDB, Laravel, PHP,
        MySQL, and Tailwind CSS.
    </p>

    <p>
        Through internships and personal projects, I have gained
        hands-on experience in frontend development, backend
        architecture, RESTful APIs, authentication systems,
        and database management.
    </p>

    <p>
        My goal is to create high-quality digital products that
        solve real-world problems while delivering exceptional
        user experiences and performance.
    </p>
</div>
            </motion.div>
        </section>
    </div>
</div>
    )
}







