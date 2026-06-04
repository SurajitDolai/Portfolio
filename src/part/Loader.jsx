import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className=" fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden">

                    <div className="absolute w-[400px] h-[400px] rounded-full bg-cyan-500/20 blur-[120px]" />

                    <div className="flex flex-col items-center">

                        {/* Logo */}
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.8,
                                ease: "easeOut",
                            }}
                            className=" text-5xl md:text-7xl font-bold text-white tracking-wide ">
                            Surajit
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                                delay: 0.5,
                                duration: 0.8,
                            }}
                            className=" mt-3 text-gray-400 tracking-[5px] uppercase text-sm ">
                            MERN & Laravel Developer
                        </motion.p>

                       
                        <div className="w-[250px] h-[3px] bg-white/10 mt-12 rounded-full overflow-hidden">

                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{
                                    duration: 2.5,
                                    ease: "easeInOut",
                                }}
                                className="
                                    h-full
                                    bg-gradient-to-r
                                    from-cyan-400
                                    via-blue-500
                                    to-violet-500
                                "
                            />
                        </div>

                       
                        <motion.p
                            animate={{
                                opacity: [0.4, 1, 0.4],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 1.5,
                            }}
                            className="
                                text-gray-500
                                mt-4
                                text-sm
                                tracking-widest
                            "
                        >
                            LOADING...
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}