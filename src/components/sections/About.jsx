import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {

    const frontendSkills = ["HTML", "JavaScript", "React", "Tailwind CSS", "Git", "Figma"];
    const backendSkills = ["Node.js", "Express", "MongoDB", "GraphQL", "REST APIs", "SQL"];
    const designSkills = ["Figma", "Adobe XD", "Sketch", "Photoshop", "Illustrator"];
    const tools = ["Git", "Webpack", "Babel", "VS Code", "Postman", "Docker", "Jest"];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20">
        <RevealOnScroll>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                    About Me
                </h2>
                <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                    <p className="text-gray-300 mb-6">
                        I'm a passionate UI developer with a knack for creating stunning and user-friendly interfaces. 
                        My journey in the tech world has been fueled by a love for design and a commitment to excellence.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Front End</h3>
                            <div className="flex flex-wrap gap-2">
                                {frontendSkills.map((tech, index) => (
                                    <span key={index} className="bg-blue-500/10  text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Back End</h3>
                            <div className="flex flex-wrap gap-2">
                                {backendSkills.map((tech, index) => (
                                    <span key={index} className="bg-blue-500/10  text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Design</h3>
                            <div className="flex flex-wrap gap-2">
                                {designSkills.map((tech, index) => (
                                    <span key={index} className="bg-blue-500/10  text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Tools</h3>
                            <div className="flex flex-wrap gap-2">
                                {tools.map((tech, index) => (
                                    <span key={index} className="bg-blue-500/10  text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="p-6 rounded-xl border-white/10 border hover:translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4"> 🎓 Education</h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                            <li>
                                <strong>Bachelor of Science in Computer Science</strong> - University of Technology, Novi Sad, Serbia (2018-2022) 
                            </li>
                            <li>
                                Relative Coursework: Web Development, UI/UX Design, Software Engineering, Data Structures
                            </li>
                        </ul>
                    </div>
                    <div className="p-6 rounded-xl border-white/10 border hover:translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4"> 💼 Work Experience</h3>
                        <div className="space-y-4 text-gray-300">
                            <div>
                                <h4 className="font-semibold">UI Developer at Mitek Systems Inc. (2018-Present)</h4>
                                <p>Developing and maintaining user interfaces for web applications using React.js and Tailwind CSS.</p>
                            </div>
                            <div>
                                <h4 className="font-semibold">Frontend Developer at HooYu Ltd. (2016-2018)</h4>
                                <p>Developing and maintaining user interfaces for web applications using React.js and Tailwind CSS.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </RevealOnScroll>
    </section>
  );
}