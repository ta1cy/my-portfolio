import Image from "next/image";

import { Github, Linkedin, Star, GitFork } from "lucide-react";

const projects = [
  {
    title: "Out-of-order Processor",
    description: "Verilog processor with reorder buffer and unified issue queue, validated on FPGA.",
    tech: ["Verilog", "FPGA", "Xilinx"],
    stars: 18,
    forks: 4,
  },
  {
    title: "Sokoban Clone",
    description: "FPGA game with VGA, PS/2 input, and BRAM-backed sprites. Team lead.",
    tech: ["Verilog", "Quartus", "Python"],
    stars: 12,
    forks: 2,
  },
  {
    title: "Real-Time Parking Assist",
    description: "STM32 rear-parking assist with FreeRTOS and sensor fusion.",
    tech: ["C", "STM32", "FreeRTOS"],
    stars: 15,
    forks: 3,
  },
  {
    title: "AI Plant Observation System",
    description: "Arduino IoT platform for plant health monitoring and anomaly detection.",
    tech: ["Arduino", "Python", "Flask"],
    stars: 10,
    forks: 1,
  },
];

const techStack = ["C", "C++", "Python", "Verilog", "STM32", "Linux", "Git", "Docker", "FreeRTOS"];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-400 font-sans px-4 py-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Hero Section */}
        <section className="md:col-span-1 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center shadow-lg">
          <img
            src="/profile.jpg"
            alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-zinc-800 mb-4 object-cover"
          />
          <h1 className="text-zinc-100 text-2xl font-bold mb-1">Joseph Zhang</h1>
          <h2 className="text-indigo-400 text-lg mb-2">UCLA · Electrical Engineering</h2>
          <p className="text-center text-sm">
            Embedded systems, signal processing, and AI-driven hardware. Building real-world solutions bridging software and hardware.
          </p>
          <p className="text-center text-xs mt-2 px-2 py-1 rounded bg-indigo-900/40 text-indigo-300 font-medium">
            Currently seeking Summer 2026 Internship opportunities.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="https://github.com/ta1cy" target="_blank" rel="noopener noreferrer">
              <Github className="w-6 h-6 text-indigo-400 hover:text-indigo-300 transition" />
            </a>
            <a href="https://linkedin.com/in/jz432" target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-6 h-6 text-indigo-400 hover:text-indigo-300 transition" />
            </a>
          </div>
        </section>

        {/* Tech Stack and Education stacked cards */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-center shadow-lg">
            <h3 className="text-zinc-100 text-lg font-semibold mb-3">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="bg-zinc-800 text-indigo-400 px-3 py-1 rounded-full text-xs font-medium border border-zinc-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
          <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-center shadow-lg">
            <h3 className="text-zinc-100 text-lg font-semibold mb-3">Education</h3>
            <div>
              <div className="text-indigo-400 font-semibold">UCLA</div>
              <div className="text-zinc-100">B.S. Electrical Engineering</div>
              <div className="text-zinc-400 text-sm mb-2">Expected June 2026</div>
              <div className="text-zinc-100 font-medium mt-2 mb-1">Key Courses:</div>
              <ul className="list-disc list-inside text-zinc-400 text-sm">
                <li>Computer Architecture</li>
                <li>Embedded Systems</li>
                <li>Digital Signal Processing</li>
                <li>Logic Design & Organization</li>
              </ul>
            </div>
          </section>
        </div>

        {/* Project Grid with flagship highlight */}
        <section className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-2">
          {projects.map((project) => {
            if (project.title === "Out-of-order Processor") {
              return (
                <div
                  key={project.title}
                  className="bg-zinc-900 border-2 border-indigo-400/80 shadow-indigo-400/30 rounded-2xl p-5 flex flex-col justify-between shadow-lg transition hover:border-yellow-400 hover:shadow-yellow-400/40 hover:bg-zinc-800/50 col-span-1 sm:col-span-2"
                  style={{ boxShadow: "0 0 16px 2px rgba(99,102,241,0.15)" }}
                >
                  <div>
                    <h4 className="text-zinc-100 font-semibold text-lg mb-1 flex items-center gap-2">
                      {project.title}
                      <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-bold bg-yellow-400/20 text-yellow-300 border border-yellow-400/40">Flagship</span>
                    </h4>
                    <p className="text-sm mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="bg-zinc-800 text-indigo-400 px-2 py-0.5 rounded-full text-xs border border-zinc-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1 text-zinc-400 text-xs">
                      <Star className="w-4 h-4" /> {project.stars}
                    </span>
                    <span className="flex items-center gap-1 text-zinc-400 text-xs">
                      <GitFork className="w-4 h-4" /> {project.forks}
                    </span>
                  </div>
                </div>
              );
            }
            return (
              <div
                key={project.title}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between shadow-lg transition hover:border-zinc-600 hover:bg-zinc-800/50"
              >
                <div>
                  <h4 className="text-zinc-100 font-semibold text-lg mb-1">{project.title}</h4>
                  <p className="text-sm mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="bg-zinc-800 text-indigo-400 px-2 py-0.5 rounded-full text-xs border border-zinc-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1 text-zinc-400 text-xs">
                    <Star className="w-4 h-4" /> {project.stars}
                  </span>
                  <span className="flex items-center gap-1 text-zinc-400 text-xs">
                    <GitFork className="w-4 h-4" /> {project.forks}
                  </span>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
