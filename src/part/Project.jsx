import swiggy from '../../public/swiggy.png'
import bloodbank from '../../public/bloodbank.png'
import todo from '../../public/todo.png'
import restaurant from '../../public/restaurant.png'
import school_management from '../../public/school.png';
import { motion } from "motion/react";



export default function Project() {
    const container = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const item = {
        hidden: {
            opacity: 0,
            y: 80,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
            },
        },
    };
    const items = [
        {
            name: "Blood Bank Management Project",
            img: bloodbank,
            desc: [
                "Manage donors and blood stock efficiently.",
                "Handle blood requests and allocations quickly.",
                "Secure login for admin, donors, and hospitals.",
                "Dashboard with reports and real-time statistics."
            ],
            techstack: ["React", "Bootstrap", "Express", "JWT", "Node.js", "Mongo DB"],
            demo: "https://blood-bank-management-phi.vercel.app/",
            github: ""
        },
        {
            name: "Todo App",
            img: todo,
            desc: [
                "Add Tasks – Users can quickly add new tasks with a title or short description.",
                "View Tasks – All pending and completed tasks are displayed in a clear, organized list.",
                "Edit or Delete Tasks – Users can edit existing tasks or delete them when no longer needed.",
                "Mark as Completed – Tasks can be marked as done, helping users track their progress."
            ],
            techstack: ["React", "Bootstrap", "Express", "JWT", "Node.js", "Mongo DB"],
            demo: "https://blood-bank-management-phi.vercel.app/",
            github: ""
        },
        {
            name: "Swiggy clone",
            img: swiggy,
            desc: [
                "Swiggy clone only frontend design with React.js.",
                "Responsive design for mobile and desktop users.",
                "Interactive UI with smooth navigation and animations.",
                "Showcase of various restaurants and food items."
            ],
            techstack: ["React", "Bootstrap", "Node.js",],
            demo: "https://swiggy-clone-six-steel.vercel.app/",
            github: ""
        },
        {
            name: "Restaurant Management Project",
            img: restaurant,
            desc: [
                "Manage restaurant operations efficiently.",
                "Handle table reservations and customer orders.",
                "Secure login for admin and staff.",
                "Dashboard with sales reports and analytics."
            ],
            techstack: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
            demo: "https://restaurant-management-phi.vercel.app/",
            github: ""
        },
        {
            name: "School Management Project",
            img: school_management,
            desc: [
                "Manage student data and personal details.",
                "Handle subjects and class information.",
                "Record and update student marks and results.",
                "Maintain attendance and teacher details."
            ],
            techstack: ["React", "Bootstrap", "Express", "JWT", "Node.js", "Mongo DB"],
            demo: "https://blood-bank-management-phi.vercel.app/",
            github: ""
        },

    ]
    return (
        <section
            className="
    w-[92%]
    md:w-[85%]
    mx-auto
    py-24
    relative
    overflow-visible
"
            id="project"
        >

            {/* BACKGROUND GLOW */}
            <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-cyan-500/10 blur-3xl rounded-full"></div>

            <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-violet-500/10 blur-3xl rounded-full"></div>

            {/* HEADING */}
            <div className="relative z-20 mb-20">

                <div className="flex items-center gap-5">

                    <div className="w-16 h-[2px] bg-cyan-400"></div>

                    <h1
                        className="
                text-5xl
                md:text-8xl
                font-black
                italic

                bg-gradient-to-r
                from-white
                to-gray-500

                bg-clip-text
                text-transparent
            "
                    >
                        Projects
                    </h1>
                </div>

                <p
                    className="
            text-gray-400
            mt-6
            md:w-[650px]
            leading-8
            text-lg
        "
                >
                    A collection of modern web applications built using
                    MERN Stack and Laravel with responsive design,
                    scalable backend architecture, and smooth user experience.
                </p>
            </div>

            {/* PROJECT LIST */}
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="
        flex
        flex-col
        gap-16
        relative
        z-10
    "
            >

                {items.map((e, i) => {

                    return (

                        <motion.div
                            key={i}
                            variants={item}
                            viewport={{ once: true, amount: 0.2 }}
                            className="
                    group
                    relative

                    grid
                    md:grid-cols-2

                    gap-10

                    bg-white/5
                    border
                    border-white/10

                    backdrop-blur-2xl

                    rounded-[40px]

                    p-6
                    md:p-8

                    overflow-visible

                    hover:border-cyan-400/30
                    hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]

                    transition-all
                    duration-500
                "
                        >

                            {/* CARD GLOW */}
                            <div
                                className="
                        absolute
                        top-0
                        right-0
                        w-72
                        h-72
                        bg-violet-500/10
                        blur-3xl
                        rounded-full
                    "
                            ></div>

                            {/* IMAGE SECTION */}
                            <div className="relative z-10">

                                {/* IMAGE */}
                                <div
                                    className="
                            overflow-hidden
                            rounded-[30px]
                            border
                            border-white/10
                        "
                                >

                                    <img
                                        src={e.img}
                                        alt={e.name}
                                        className="
                                w-full
                                h-[260px]
                                md:h-[350px]

                                object-cover

                                rounded-[30px]

                                group-hover:scale-105

                                transition-all
                                duration-700
                            "
                                    />
                                </div>

                                {/* BUTTONS */}
                                <div className="flex gap-4 mt-6">

                                    {/* LIVE DEMO */}
                                    <a
                                        href={e.demo}
                                        target="_blank"
                                        className="
                                flex-1
                                text-center

                                py-3.5
                                rounded-2xl

                                bg-gradient-to-r
                                from-cyan-500
                                to-blue-600

                                text-white
                                font-semibold

                                shadow-lg
                                shadow-cyan-500/20

                                hover:scale-[1.03]

                                transition-all
                                duration-300
                            "
                                    >
                                        Live Demo
                                    </a>

                                    {/* GITHUB */}
                                    <a
                                        href={e.github}
                                        target="_blank"
                                        className="
                                flex-1
                                text-center

                                py-3.5
                                rounded-2xl

                                border
                                border-white/10

                                bg-white/5
                                backdrop-blur-xl

                                text-white
                                font-semibold

                                hover:bg-white/10
                                hover:border-cyan-400/20

                                transition-all
                                duration-300
                            "
                                    >
                                        GitHub
                                    </a>

                                </div>
                            </div>

                            {/* CONTENT */}
                            <div
                                className="
                        relative
                        z-10

                        flex
                        flex-col
                        justify-center
                    "
                            >

                                {/* PROJECT NUMBER */}
                                <p
                                    className="
                            text-cyan-400
                            text-sm
                            tracking-[4px]
                            uppercase
                            mb-4
                        "
                                >
                                    Project {i + 1}
                                </p>

                                {/* TITLE */}
                                <h2
                                    className="
                            text-3xl
                            md:text-5xl
                            font-black
                            leading-tight

                            bg-gradient-to-r
                            from-white
                            to-gray-400

                            bg-clip-text
                            text-transparent
                        "
                                >
                                    {e.name}
                                </h2>

                                {/* DESCRIPTION */}
                                <ul className="mt-8 space-y-4">

                                    {e.desc?.map((el, ind) => (

                                        <li
                                            key={ind}
                                            className="
                                    text-gray-300
                                    leading-8

                                    flex
                                    gap-3
                                "
                                        >

                                            <span className="text-cyan-400 mt-1">
                                                ▹
                                            </span>

                                            {el}
                                        </li>
                                    ))}
                                </ul>

                                {/* TECH STACK */}
                                <div className="flex flex-wrap gap-3 mt-10">

                                    {e.techstack?.map((el, ind) => (

                                        <span
                                            key={ind}
                                            className="
                                    px-5
                                    py-2

                                    rounded-full

                                    bg-cyan-500/10
                                    border
                                    border-cyan-400/20

                                    text-cyan-200
                                    text-sm
                                    font-medium

                                    backdrop-blur-xl

                                    hover:bg-cyan-500/20

                                    transition-all
                                    duration-300
                                "
                                        >
                                            {el}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </motion.div>
        </section>
    )
}