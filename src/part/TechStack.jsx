import {
  FaReact,
  FaNodeJs,
  FaLaravel,
  FaPhp,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiMongodb,
  SiMysql,
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiNextdotjs,
  SiGithub,
} from "react-icons/si";

export default function TechStack() {
  const technologies = [
    { name: "HTML5", icon: <FaHtml5 size={40} /> },
    { name: "CSS3", icon: <FaCss3Alt size={40} /> },
    { name: "JavaScript", icon: <SiJavascript size={40} /> },
    { name: "React.js", icon: <FaReact size={40} /> },
    { name: "Next.js", icon: <SiNextdotjs size={40} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={40} /> },

    { name: "Node.js", icon: <FaNodeJs size={40} /> },
    { name: "Express.js", icon: <SiExpress size={40} /> },
    { name: "MongoDB", icon: <SiMongodb size={40} /> },

    { name: "PHP", icon: <FaPhp size={40} /> },
    { name: "Laravel", icon: <FaLaravel size={40} /> },
    { name: "MySQL", icon: <SiMysql size={40} /> },

    { name: "Git", icon: <FaGitAlt size={40} /> },
    { name: "GitHub", icon: <SiGithub size={40} /> },
  ];

  return (
    <section className="w-full py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[5px] text-cyan-400 text-sm">
            Technologies
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-4">
            My Tech Stack
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Technologies and tools I use to build modern,
            scalable, and high-performance web applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {technologies.map((tech, index) => (
            <div
              key={index}
              className="
              group
              bg-white/5
              border
              border-white/10
              rounded-2xl
              p-8
              flex
              flex-col
              items-center
              justify-center
              gap-4
              hover:border-cyan-400/50
              hover:-translate-y-2
              transition-all
              duration-300
            "
            >
              <div className="text-cyan-400 group-hover:scale-110 transition">
                {tech.icon}
              </div>

              <h3 className="font-medium text-center">
                {tech.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}