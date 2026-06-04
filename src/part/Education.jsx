import {motion} from 'motion/react'

export default function Education() {
    const container = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.3,
                
            },
        },
    };

    const item = {
        hidden: {
            opacity: 0,
            x: 40,
        },
        visible: {
            opacity: 1,
            x: 0,
        },
    };




    return (
        <div className='w-[90%]  m-auto my-5 md:my-0 md:h-screen overflow-hidden bg-gray-950' id='education' >
            <hr className='border-b-2 border-gray-200  w-[90%] ms-[10%]' />
            <p className='text-7xl px-28 text-center bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent font-bold italic p-3 md:inline-block my-10 md:my-0 '>Education</p>
            <hr className='border-b-2 border-gray-200 my-1 w-[27%]' />

            <motion.div
    className="
    grid 
    md:grid-cols-3 
    gap-8 
    mt-20 
    px-4 md:px-10
"
    variants={container}
    initial="hidden"
    whileInView="visible"
    viewport={{ amount: 0.2, once: false }}
>

    {/* MCA */}
    <motion.div
        variants={item}
        whileHover={{ y: -10 }}
        transition={{ duration: 0.4 }}
        className="
        relative
        group
        overflow-hidden
        rounded-3xl
        bg-white/5
        backdrop-blur-xl
        border border-white/10
        shadow-2xl
        p-8
        h-[380px]
        cursor-pointer
    "
    >

        {/* Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

        {/* Degree */}
        <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mb-6">
                <span className="text-3xl">🎓</span>
            </div>

            <p className="text-gray-400 uppercase tracking-[4px] text-sm">
                Post Graduation
            </p>

            <h2 className="text-white text-2xl font-bold mt-4 leading-snug">
                Master of Computer Applications
            </h2>

            <p className="text-cyan-400 mt-3 text-lg">
                Meghnad Saha Institute of Technology
            </p>

            <div className="mt-8 space-y-3">
                <p className="text-gray-300">
                    📅 2023 - 2025
                </p>

                <p className="text-gray-300">
                    📍 Kolkata, India
                </p>
            </div>
        </div>
    </motion.div>

    {/* BCA */}
    <motion.div
        variants={item}
        whileHover={{ y: -10 }}
        transition={{ duration: 0.4 }}
        className="
        relative
        group
        overflow-hidden
        rounded-3xl
        bg-white/5
        backdrop-blur-xl
        border border-white/10
        shadow-2xl
        p-8
        h-[380px]
        cursor-pointer
    "
    >

        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

        <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-400/20 flex items-center justify-center mb-6">
                <span className="text-3xl">💻</span>
            </div>

            <p className="text-gray-400 uppercase tracking-[4px] text-sm">
                Graduation
            </p>

            <h2 className="text-white text-2xl font-bold mt-4 leading-snug">
                Bachelor of Computer Applications
            </h2>

            <p className="text-violet-400 mt-3 text-lg">
                Mahishadal Raj College
            </p>

            <div className="mt-8 space-y-3">
                <p className="text-gray-300">
                    📅 2020 - 2023
                </p>

                <p className="text-gray-300">
                    📍 Mahishadal, East Medinipur
                </p>
            </div>
        </div>
    </motion.div>

    {/* HS */}
    <motion.div
        variants={item}
        whileHover={{ y: -10 }}
        transition={{ duration: 0.4 }}
        className="
        relative
        group
        overflow-hidden
        rounded-3xl
        bg-white/5
        backdrop-blur-xl
        border border-white/10
        shadow-2xl
        p-8
        h-[380px]
        cursor-pointer
    "
    >

        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

        <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-pink-500/10 border border-pink-400/20 flex items-center justify-center mb-6">
                <span className="text-3xl">🏫</span>
            </div>

            <p className="text-gray-400 uppercase tracking-[4px] text-sm">
                Higher Secondary
            </p>

            <h2 className="text-white text-2xl font-bold mt-4 leading-snug">
                High Secondary (H.S)
            </h2>

            <p className="text-pink-400 mt-3 text-lg">
                Chaksimulia Kamakhya Vidyapith
            </p>

            <div className="mt-8 space-y-3">
                <p className="text-gray-300">
                    📅 2018 - 2020
                </p>

                <p className="text-gray-300">
                    📍 Thekuachak, East Medinipur
                </p>
            </div>
        </div>
    </motion.div>

</motion.div>
        </div>
    );
}
