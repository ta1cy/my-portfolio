import { Github, Linkedin, Mail, ChevronRight, Cpu, Target, Trophy, Brain, Camera, Leaf, Download } from "lucide-react";
import Image from "next/image";

// --- FULL DATA FROM YOUR PDF ---
const portfolio = {
  hero: {
    name: "Joseph Zhang",
    title: "UCLA · Electrical Engineering",
    bio: "This portfolio is intended to complement my resume by showcasing a selection of projects I developed during my college years. I have always believed that the most important part of an engineering education is engaging in hands-on work while applying theoretical concepts. During my undergraduate studies in electrical and computer engineering, I worked on several projects spanning multiple domains and varying levels of technical depth. For each project, I will provide a brief overview, relevant graphics, my specific contributions, and any resulting outcomes. I hope this portfolio offers sufficient insight into my work and my passion for engineering!", 
    email: "yanzh2432@gmail.com",
    github: "https://ta1cy.github.io",
    linkedin: "https://linkedin.com/in/jz432",
    image: "/profile.jpg"
  },
  projects: [
    {
      id: "iot-plant",
      title: "IoT Plant Observation System",
      role: "1st Place - UCSB Hackathon",
      icon: Leaf,
      image: "/plant-iot.png", // Ensure this is in public/
      tech: ["Arduino", "C++", "Python", "Flask", "OpenCV"],
      overview: [
        "This project was developed as a submission for the UCSB 10th Hackathon event.",
        "It consists of an Arduino-based IoT system created to monitor plant health in real time.",
        "The platform uses soil moisture, humidity, temperature sensors to track environmental conditions around the plant.",
        "A live webcam feed is processed through several image preprocessing stages to detect leaf discoloration and possible anomalies.",
        "All sensor readings and camera analysis results are streamed to a Flask server, where a dashboard displays real time data, visualizations, and time series logs."
      ],
      contributions: [
        "Sensor acquisition board and integrated the and temperature sensors.",
        "Computer vision module, which includes grayscale conversion, thresholding, contrast adjustments, and an anomaly classifier fordetecting leaf discoloration.",
      ],
      results: [
        "The system was able to monitor the various plant environments and generate data.",
        "This project won first place in the Environmental category of the UCSB 10th Hackathon event.",
        "You can read a demonstration on the full project description and see the <a href='https://devpost.com/software/thirsty-plants?_gl=1*1m9iuph*_gcl_au*MTgzNTA5Nzc2NC4xNzU5MjE1MTAy*_ga*MjEwNTc5OTc2My4xNzU5MjE1MTAy*_ga_0YHJK3Y10M*czE3NjQwOTY2ODYkbzckZzEkdDE3NjQwOTg3MTAkajU2JGwwJGgw' target='_blank' style='color: #4f46e5; text-decoration: underline;'>Devpost page Thirsty Plants</a>.",
      ]
    },
    {
      id: "spring-morph",
      title: "SpringMorph Haptic User Study",
      role: "Research Assistant @ HAX Lab",
      icon: Cpu,
      image: "/springmorph.png", 
      tech: ["3D Printing", "Embedded Systems", "Unity", "Serial Comms"],
      overview: [
        "This project was part of my work at the Human AI Experience Lab, supporting the SpringMorph haptic user study led by visiting PhD student Carlos Gilberto.",
        "It consists of an 18 unit array of spring-powered actuators designed to generate programmable shape shifting tactile feedback for VR and MR environments.",
        "The system uses 3D printed mechanical components, embedded sensors, and actuators to produce precise physical servo deformation patterns for user studies in haptic perception.",
      ],
      contributions: [
        "Led the precision 3D printing, mechanical assembly workflow, and debugging process for the platform, including fabrication and calibrationof all sensors and servo motion.",
        "Helped design and implement the serial communication protocol that coordinated individual and group actuator behavior.",
        "Assisted with integration between Unity and actuator array by establishing a bidirectional serial pipeline and building example VR and MR environments using the Meta XR SDK."
      ],
      results: [
        "Produced a fully assembled and calibrated actuator array suitable for lab demonstrations and early user study testing.",
        "Supported the preparation of the SpringMorph system for demonstration and user study development within the HAX Lab.",
      ]
    },
    {
      id: "news-classifier",
      title: "Online News Popularity Classifier",
      role: "ML Research Coursework",
      icon: Brain,
      image: "/news-ai.png", 
      tech: ["Python", "K-Means", "SVD", "Neural Networks"],
      overview: [
        "This project was developed as the final course project for EC ENGR 133A, where we analyzed the Online News Popularity dataset containing 39,644news articles and 58 features.",
        "The goal was to build a classification system that predicts whether an article will be \"popular\" based on textual, metadata, and engagement-related features.",
      ],
      contributions: [
        "Implemented all preprocessing steps, including standardization, feature reduction, correlation filtering, and dataset transformations (log, square, sqrt).",
        "Developed and evaluated the linear classification pipeline, including K-means clustering, SVD analysis, and FLOP/numerical-stability calculations.",
        "Built the nonlinear MLP classifier that achieved near-perfect accuracy and AUC, and performed full training/testing evaluation with confusion matrices."
      ],
      results: [
        "Linear models achieved around 55–63%, depending on engineering.",
        "Adding nonlinear transformations accuracy drastically to around 87% improved (AUC ≈ 0.955).",
        "The final neural-network classifier achieved near-ideal performance: ~99.2% accuracy, 0.999 AUC, and very low RMS error. Demonstrating that the nonlinear model demonstrated the best numerical stability and generalization.",
      ]
    },
    {
      id: "smart-framing",
      title: "Smart Portrait Framing",
      role: "Computer Vision Engineering",
      icon: Camera,
      image: "/smart-framing.png", 
      tech: ["Python", "YOLOv8", "MediaPipe", "Computer Vision"],
      overview: [
        "This project was developed as a standalone computer vision system for dynamic portrait framing and multi-person tracking, inspired by my applied vision work during my internship experience at DTEN.",
        "It consists of a real-time face detection, identity tracking, and layout generation pipeline built on top of YOLO models, face-mesh tracking, and stabilization algorithms.",
        "The system uses two primary vision modules: a face detector for global framing and a dense 478-point face mesh model for fine-grained head orientation and speaker-aware focus.",
        "A smoothing and re-entry correction mechanism is applied to reduce jitter, remove duplicates, and ensure consistent identity assignment across frames.",
      ],
      contributions: [
        "Implemented the complete framing system in Python, including face detection, mesh tracking, and bounding box fusion using YOLOv8 face and Google MediaPipe Face Landmarker.",
        "Designed the identity stabilization module that uses temporal filtering, head pose estimation, and de duplication rules to maintain stable identity assignments across multiple faces.",
      ],
      results: [
        "Produced a fully functional real time portrait framing demo capable of tracking multiple subjects and generating stable cropped outputs.",
        "Full implementedtation, documentation, and code are available on the <a href='https://github.com/ta1cy/smartframinglocal/tree/master' target='_blank' style='color: #4f46e5; text-decoration: underline;'>GitHub project smartframing</a>.",
      ]
    }
  ]
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* --- SIDEBAR / MOBILE NAV --- */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200 px-6 py-4 flex justify-between items-center md:hidden">
        <span className="font-bold text-lg">Joseph Zhang</span>
        <a href={portfolio.hero.github} className="text-sm font-medium text-indigo-600">GitHub Profile</a>
      </nav>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row">
        
        {/* --- LEFT COLUMN: FIXED INTRO (Desktop) --- */}
        <aside className="md:w-1/3 lg:w-1/4 md:h-screen md:sticky md:top-0 p-8 flex flex-col justify-between border-r border-zinc-100 bg-zinc-50/50 pt-20 md:pt-8">
          <div>
            <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <Image src={portfolio.hero.image} alt="Profile" fill className="object-cover" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 mb-2">{portfolio.hero.name}</h1>
            <p className="text-indigo-600 font-medium mb-6">{portfolio.hero.title}</p>
            <p className="text-zinc-600 text-sm leading-relaxed mb-8">
              {portfolio.hero.bio}
            </p>
            
            {/* Table of Contents */}
            <nav className="hidden md:block">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4">Projects</p>
              <ul className="space-y-3">
                {portfolio.projects.map((p) => (
                  <li key={p.id}>
                    <a href={`#${p.id}`} className="flex items-center gap-2 text-sm text-zinc-600 hover:text-indigo-600 transition group">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 group-hover:bg-indigo-600 transition"></span>
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex gap-4 mt-8 md:mt-0">
             <a href={portfolio.hero.github} target="_blank" className="text-zinc-400 hover:text-zinc-900"><Github className="w-5 h-5"/></a>
             <a href={portfolio.hero.linkedin} target="_blank" className="text-zinc-400 hover:text-zinc-900"><Linkedin className="w-5 h-5"/></a>
             <a href={`mailto:${portfolio.hero.email}`} className="text-zinc-400 hover:text-zinc-900"><Mail className="w-5 h-5"/></a>
          </div>
        </aside>

        {/* --- RIGHT COLUMN: SCROLLABLE CONTENT --- */}
        <main className="md:w-2/3 lg:w-3/4 p-6 md:p-16 lg:p-24 space-y-32">
          
          {portfolio.projects.map((project, index) => (
            <section key={project.id} id={project.id} className="scroll-mt-20">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4 text-indigo-600 font-medium text-sm bg-indigo-50 w-fit px-3 py-1 rounded-full">
                  <project.icon className="w-4 h-4" />
                  {project.role}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6">{project.title}</h2>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-mono text-zinc-500 border border-zinc-200 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Detailed Content Grid */}
              <div className="grid grid-cols-1 gap-12">
                
                {/* Overview */}
                <div className="prose prose-zinc max-w-none">
                  <h3 className="text-xl font-bold text-zinc-900 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-indigo-600" /> Overview
                  </h3>
                  {Array.isArray(project.overview) ? (
                    <ul className="space-y-3">
                      {project.overview.map((item, i) => (
                        <li key={i} className="flex gap-3 text-zinc-600 leading-relaxed text-lg">
                          <span className="w-2 h-2 bg-indigo-400 rounded-full shrink-0 mt-3"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-zinc-600 leading-relaxed text-lg">
                      {project.overview}
                    </p>
                  )}
                </div>

                {/* Main Image */}
                <div className="relative w-full aspect-[4/3] max-h-96 rounded-2xl overflow-hidden shadow-2xl shadow-zinc-200 border border-zinc-100">
                   {/* Make sure images exist in public/ folder */}
                   <Image src={project.image} alt={project.title} fill className="object-contain hover:scale-105 transition duration-700 bg-zinc-50" />
                </div>

                {/* Two Columns for Contribs & Results */}
                <div className="grid md:grid-cols-2 gap-8 bg-zinc-50 p-8 rounded-2xl border border-zinc-100">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-indigo-600" /> My Contributions
                    </h3>
                    <ul className="space-y-3">
                      {project.contributions.map((item, i) => (
                        <li key={i} className="flex gap-3 text-zinc-600 text-sm leading-relaxed">
                          <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-500" /> Results
                    </h3>
                    {Array.isArray(project.results) ? (
                      <ul className="space-y-3">
                        {project.results.map((item, i) => (
                          <li key={i} className="flex gap-3 text-zinc-600 text-sm leading-relaxed">
                            <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                            <span dangerouslySetInnerHTML={{ __html: item }} />
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-zinc-600 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: project.results }}>
                      </p>
                    )}
                  </div>
                </div>

              </div>
              
              {/* Divider */}
              {index !== portfolio.projects.length - 1 && (
                <div className="w-full h-px bg-zinc-100 mt-32" />
              )}
            </section>
          ))}

          {/* Footer */}
          <footer className="pt-20 pb-10 text-center text-zinc-400 text-sm">
            <p>© 2025 Joseph Zhang. Built with Next.js & Tailwind.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
