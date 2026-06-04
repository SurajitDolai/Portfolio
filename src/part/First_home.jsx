import { motion } from "framer-motion";
import myimage from "../../public/myimage.png";

export default function First_home() {
    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = '/file/Resume.pdf';
        link.download = 'Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    return (
        <section
            id="home"
            className="
            relative
            min-h-screen
            bg-[#050816]
            overflow-hidden
            flex
            items-center
        "
        >
            {/* Background Glow */}
            <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full" />
            <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-violet-500/20 blur-[150px] rounded-full" />

            {/* Animated Line */}
            <motion.div
                animate={{ x: ["-100%", "100%"] }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="
                absolute
                top-1/2
                h-[1px]
                w-[400px]
                bg-gradient-to-r
                from-transparent
                via-cyan-400
                to-transparent
            "
            />

            <div
                className="
                relative
                z-10
                w-[92%]
                md:w-[85%]
                mx-auto
                grid
                md:grid-cols-2
                gap-20
                items-center
                py-20
            "
            >
                {/* LEFT SIDE */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="
                        inline-flex
                        items-center
                        gap-3
                        px-5
                        py-2
                        rounded-full
                        bg-cyan-500/10
                        border
                        border-cyan-400/20
                        backdrop-blur-xl
                        text-cyan-300
                        text-sm
                    "
                    >
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                        MERN & Laravel Developer
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="
                        mt-8
                        text-5xl
                        md:text-8xl
                        font-black
                        text-white
                        leading-none
                    "
                    >
                        Crafting
                        <br />

                        <span
                            className="
                            text-transparent
                            bg-clip-text
                            bg-gradient-to-r
                            from-cyan-400
                            via-blue-500
                            to-violet-500
                        "
                        >
                            Digital Products
                        </span>

                        <br />
                        That Matter
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="
                        mt-8
                        text-gray-400
                        text-lg
                        leading-8
                        max-w-xl
                    "
                    >
                        Hi, I'm Surajit Dolai — a Full Stack Developer
                        specializing in MERN Stack and Laravel.
                        I create scalable web applications,
                        modern user experiences, and efficient backend systems.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="flex flex-wrap gap-5 mt-10"
                    >
                        <a
                            href="#project"
                            className="
                            px-8
                            py-4
                            rounded-2xl
                            bg-gradient-to-r
                            from-cyan-500
                            to-blue-600
                            text-white
                            font-semibold
                            shadow-lg
                            shadow-cyan-500/30
                            hover:scale-105
                            transition
                        "
                        >
                            View Projects
                        </a>

                        <button
                            onClick={handleDownload}
                            className="
                            px-8
                            py-4
                            rounded-2xl
                            border
                            border-white/10
                            bg-white/5
                            backdrop-blur-xl
                            text-white
                            hover:bg-white/10
                            transition
                        "
                        >
                            Download Resume
                        </button>
                    </motion.div>

                    {/* Stats */}
                    <div className="flex gap-10 mt-14 flex-wrap">
                        <div>
                            <h3 className="text-4xl font-bold text-cyan-400">
                                10+
                            </h3>
                            <p className="text-gray-500">
                                Projects
                            </p>
                        </div>

                        <div>
                            <h3 className="text-4xl font-bold text-violet-400">
                                3+
                            </h3>
                            <p className="text-gray-500">
                                Internships
                            </p>
                        </div>

                        <div>
                            <h3 className="text-4xl font-bold text-pink-400">
                                100%
                            </h3>
                            <p className="text-gray-500">
                                Passion
                            </p>
                        </div>
                    </div>

                    {/* Social */}
                    <div className="flex gap-5 mt-12">
                        <a
                            href="https://github.com/SurajitDolai"
                            target="_blank"
                            rel="noreferrer"
                            className="
                            w-14 h-14
                            rounded-2xl
                            bg-white/5
                            border border-white/10
                            flex items-center justify-center
                            hover:-translate-y-2
                            transition
                        "
                        >
                            <i className="fa-brands fa-github text-2xl text-white"></i>
                        </a>

                        <a
                            href="https://www.linkedin.com"
                            target="_blank"
                            rel="noreferrer"
                            className="
                            w-14 h-14
                            rounded-2xl
                            bg-white/5
                            border border-white/10
                            flex items-center justify-center
                            hover:-translate-y-2
                            transition
                        "
                        >
                            <i className="fa-brands fa-linkedin text-2xl text-blue-400"></i>
                        </a>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <motion.div
                    initial={{
                        opacity: 0,
                        rotate: -8,
                        scale: 0.8,
                    }}
                    animate={{
                        opacity: 1,
                        rotate: 0,
                        scale: 1,
                    }}
                    transition={{ duration: 1 }}
                    className="flex justify-center"
                >
                    <div className="relative">

                        {/* Floating Cards */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                            }}
                            className="
                            absolute
                            top-10
                            -left-10
                            px-4 py-3
                            rounded-xl
                            bg-white/10
                            backdrop-blur-xl
                            border border-white/10
                            text-white
                            z-10
                        "
                        >
                            ⚛ React.js
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                            }}
                            className="
                            absolute
                            top-32
                            -right-8
                            px-4 py-3
                            rounded-xl
                            bg-white/10
                            backdrop-blur-xl
                            border border-white/10
                            text-white
                            z-10
                        "
                        >
                            🚀 Laravel
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                            }}
                            className="
                            absolute
                            bottom-24
                            -left-8
                            px-4 py-3
                            rounded-xl
                            bg-white/10
                            backdrop-blur-xl
                            border border-white/10
                            text-white
                            z-10
                        "
                        >
                            🍃 MongoDB
                        </motion.div>

                        {/* Image Card */}
                        <div
                            className="
                            relative
                            w-[320px]
                            h-[420px]
                            md:w-[450px]
                            md:h-[550px]
                            rounded-[40px]
                            overflow-hidden
                            bg-white/5
                            border border-white/10
                            backdrop-blur-2xl
                            p-4
                        "
                        >
                            <img
                                src={myimage}
                                alt="Surajit"
                                className="
                                w-full
                                h-full
                                object-cover
                                rounded-[30px]
                            "
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                }}
                className="
                absolute
                bottom-8
                left-1/2
                -translate-x-1/2
            "
            >
                <div className="w-7 h-12 rounded-full border border-white/20 flex justify-center">
                    <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2"></div>
                </div>
            </motion.div>
        </section>
    );
}