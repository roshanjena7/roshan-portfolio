
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Particles from "@tsparticles/react";
import { useEffect } from "react";

const skills = [
  {
    title: "AI & Machine Learning",
    items: ["Python", "Machine Learning", "CNN", "NLP", "Scikit-learn"],
  },
  {
    title: "Full Stack Development",
    items: ["React.js", "Next.js", "Node.js", "FastAPI", "PHP", "Tailwind CSS"],
  },
  {
    title: "Robotics & Embedded Systems",
    items: ["ROS2", "Gazebo", "ESP32", "Arduino", "Raspberry Pi", "MQTT"],
  },
  {
    title: "Electrical Engineering",
    items: ["MATLAB", "Simulink", "Power Systems", "VLSI", "Analog IC Design"],
  },
  {
    title: "Tools & Databases",
    items: ["Git", "GitHub", "PostgreSQL", "SQLite", "Supabase", "VS Code"],
  },
  {
    title: "Other Technologies",
    items: ["IoT", "Computer Vision", "SEO", "UI/UX", "Data Visualization"],
  },
];

const projects = [
  {
    name: "GridGuard AI",
    category: "AI + Electrical Engineering",
    description:
      "An AI-powered power grid fault detection and analysis platform featuring load-flow analysis, Y-Bus calculations, fault classification, relay coordination and analytics.",
    tech: ["Python", "FastAPI", "React", "Scikit-learn"],
    link: "https://github.com/roshanjena7/GridGuard-AI",
    featured: true,
    visual: "⚡",
  },
  {
    name: "Road Guardian",
    category: "IoT + Road Safety",
    description:
      "A smart vehicle safety and emergency response prototype combining GPS, sensor monitoring and communication technologies to support faster accident response.",
    tech: ["Raspberry Pi", "GPS", "GSM", "MPU6050"],
    visual: "🚘",
  },
  {
    name: "Autonomous Parafoil Mission Control",
    category: "Robotics + Reinforcement Learning",
    description:
      "An autonomous parafoil simulation project exploring reinforcement learning approaches using Q-learning and Deep Q-Networks.",
    tech: ["Python", "Reinforcement Learning", "DQN", "Simulation"],
    link: "https://github.com/roshanjena7/Autonomous-Parafoil-Mission-Control",
    visual: "🪂",
  },
  {
    name: "SolarVision AI",
    category: "Artificial Intelligence",
    description:
      "An image classification project using a trained machine learning model to recognize handwritten numerical inputs.",
    tech: ["Python", "CNN", "Machine Learning"],
    link: "https://github.com/roshanjena7/SolarVision-AI",
    visual: "☀️",
  },
  {
    name: "AI Fake News Detection",
    category: "AI + Full Stack Development",
    description:
      "A web-based fake news detection application combining a machine learning classification model with a modern frontend and Python backend.",
    tech: ["React", "FastAPI", "Python", "NLP"],
    image: "/fake-news.png",
    visual: "📰",
  },
  {
    name: "Autonomous Rover",
    category: "Robotics + Simulation",
    description:
      "A robotics simulation project involving rover modeling, ROS2 integration, sensor configuration and Gazebo simulation.",
    tech: ["ROS2", "Gazebo", "Python", "URDF"],
    visual: "🤖",
  },
  {
    name: "AI Gesture Control",
    category: "Computer Vision",
    description:
      "A gesture recognition project exploring computer vision and MATLAB-based interaction techniques.",
    tech: ["MATLAB", "Computer Vision", "Image Processing"],
    image: "/gesture-control.png",
    visual: "✋",
  },
];

const experience = [
  {
    role: "Web Developer",
    organization: "Akoode Technology",
    location: "Gurugram",
    description:
      "Worked on web development and modern application technologies.",
  },
  {
    role: "SEO",
    organization: "Rixly AI",
    location: "",
    description:
      "Worked on search engine optimization and digital visibility.",
  },
  {
    role: "AI-Powered 5G IoT Builder",
    organization: "IIT Delhi",
    location: "",
    description:
      "Explored the integration of artificial intelligence, 5G and Internet of Things technologies.",
  },
  {
    role: "Robotics",
    organization: "IIT Kharagpur",
    location: "",
    description:
      "Gained exposure to robotics concepts and practical engineering applications.",
  },
  {
    role: "Analog IC Design",
    organization: "Silicon University",
    location: "Bhubaneswar",
    description:
      "Explored analog integrated circuit design and semiconductor fundamentals.",
  },
];

export default function Home() {
  useEffect(() => {
    const glow = document.getElementById("cursor-glow");

    const moveGlow = (e: MouseEvent) => {
      if (!glow) return;
      glow.style.left = `${e.clientX - 150}px`;
      glow.style.top = `${e.clientY - 150}px`;
    };

    document.addEventListener("mousemove", moveGlow);
    return () => document.removeEventListener("mousemove", moveGlow);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080d19] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute right-0 top-1/2 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      <Particles
        id="tsparticles"
        options={{
          background: { color: "transparent" },
          fpsLimit: 60,
          particles: {
            number: { value: 35 },
            color: { value: "#60a5fa" },
            links: {
              enable: true,
              color: "#3b82f6",
              distance: 150,
              opacity: 0.2,
            },
            move: { enable: true, speed: 0.6 },
            size: { value: 2 },
            opacity: { value: 0.35 },
          },
        }}
        className="pointer-events-none fixed inset-0 z-0"
      />

      <div
        id="cursor-glow"
        className="pointer-events-none fixed z-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
      />

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080d19]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-bold tracking-tight">
            Roshan<span className="text-blue-400">.Jena</span>
          </a>

          <div className="hidden gap-7 text-sm text-slate-300 md:flex">
            <a href="#about" className="hover:text-blue-400">About</a>
            <a href="#skills" className="hover:text-blue-400">Skills</a>
            <a href="#projects" className="hover:text-blue-400">Projects</a>
            <a href="#experience" className="hover:text-blue-400">Experience</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
          </div>

          <a
            href="/resume.pdf"
            download
            className="rounded-lg border border-blue-400/40 px-4 py-2 text-sm text-blue-300 transition hover:bg-blue-500/10"
          >
            Resume ↓
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <Image
            src="/profile.png"
            alt="Roshan Jena"
            width={160}
            height={160}
            priority
            className="rounded-full border-4 border-blue-500/60 object-cover shadow-[0_0_65px_rgba(59,130,246,0.3)]"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-300"
        >
          Electrical & Electronics Engineering · Class of 2027
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-5 text-5xl font-extrabold tracking-tight md:text-7xl"
        >
          Hi, I&apos;m <span className="text-blue-400">Roshan Jena.</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 text-xl font-medium text-slate-300 md:text-2xl"
        >
          Building at the intersection of AI, Robotics & Engineering.
        </motion.h2>

        <p className="mb-9 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
          I am a fourth-year Electrical & Electronics Engineering student
          passionate about building intelligent systems, developing software
          and solving real-world engineering problems through technology.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-blue-600 px-7 py-3 font-semibold shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Explore My Projects
          </a>
          <a
            href="/resume.pdf"
            download
            className="rounded-xl border border-white/20 px-7 py-3 font-semibold transition hover:-translate-y-1 hover:bg-white/10"
          >
            Download Resume
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
          <a href="https://github.com/roshanjena7" target="_blank" rel="noreferrer" className="hover:text-blue-400">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/roshanjena7/" target="_blank" rel="noreferrer" className="hover:text-blue-400">LinkedIn ↗</a>
          <a href="mailto:roshansillicon@gmail.com" className="hover:text-blue-400">roshansillicon@gmail.com ↗</a>
          <a href="tel:+916371020732" className="hover:text-blue-400">+91 63710 20732 ↗</a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">A little about me</p>
          <h2 className="text-3xl font-bold md:text-4xl">About Me</h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-xl md:p-12">
          <p className="text-lg leading-9 text-slate-300">
            I am pursuing my B.Tech in Electrical & Electronics Engineering
            at Silicon University, Bhubaneswar. My interests span artificial
            intelligence, full-stack development, robotics, embedded systems
            and electrical power systems.
          </p>
          <p className="mt-5 text-lg leading-9 text-slate-300">
            I enjoy taking ideas from concepts to working prototypes —
            whether that means developing an AI-powered application,
            simulating an autonomous robot or building an IoT-based system.
            I am always looking to learn, experiment and create technology
            that solves meaningful problems.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">What I work with</p>
          <h2 className="text-3xl font-bold md:text-4xl">Technical Skills</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-7"
            >
              <h3 className="mb-5 text-xl font-semibold text-blue-300">{skill.title}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">Things I have built</p>
          <h2 className="text-3xl font-bold md:text-4xl">Featured Projects</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            A selection of projects across AI, electrical engineering,
            robotics, software and embedded systems.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.08 }}
              whileHover={{ y: -7 }}
              className={`overflow-hidden rounded-2xl border bg-white/[0.04] transition ${
                project.featured
                  ? "border-blue-400/50 shadow-lg shadow-blue-500/10"
                  : "border-white/10"
              }`}
            >
              <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-slate-900 to-purple-950">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <>
                    <div className="absolute h-36 w-36 rounded-full bg-blue-500/20 blur-3xl" />
                    <span className="relative text-6xl">{project.visual}</span>
                  </>
                )}
                {project.featured && (
                  <span className="absolute left-4 top-4 rounded-full border border-blue-300/30 bg-blue-950/80 px-3 py-1 text-xs font-semibold text-blue-200">
                    Featured Project
                  </span>
                )}
              </div>

              <div className="p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {project.category}
                </p>
                <h3 className="mb-3 text-xl font-bold">{project.name}</h3>
                <p className="min-h-28 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/5 px-2.5 py-1.5 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    View on GitHub <span>↗</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="relative z-10 mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">My journey</p>
          <h2 className="text-3xl font-bold md:text-4xl">Experience & Technical Programs</h2>
        </div>

        <div className="relative space-y-6 border-l border-blue-500/40 pl-7 md:pl-10">
          {experience.map((item, index) => (
            <motion.div
              key={`${item.organization}-${item.role}`}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-6"
            >
              <span className="absolute -left-[34px] top-8 h-3 w-3 rounded-full border-2 border-blue-300 bg-[#080d19] md:-left-[47px]" />
              <p className="text-sm font-semibold text-blue-400">{item.organization}</p>
              <h3 className="mt-2 text-xl font-bold">{item.role}</h3>
              {item.location && <p className="mt-1 text-sm text-slate-500">{item.location}</p>}
              <p className="mt-3 leading-7 text-slate-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-950/60 to-slate-900/60 p-8 md:p-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">Education</p>
          <h2 className="text-2xl font-bold md:text-3xl">Silicon University</h2>
          <p className="mt-3 text-slate-300">B.Tech — Electrical & Electronics Engineering</p>
          <p className="mt-2 text-sm text-slate-400">Bhubaneswar, Odisha · Fourth Year · Expected 2027</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 mx-auto max-w-4xl scroll-mt-24 px-6 py-24 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">Let's connect</p>
        <h2 className="text-3xl font-bold md:text-5xl">Have an idea? Let's build it.</h2>
        <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-400">
          I am open to connecting with engineers, developers, researchers
          and teams working on interesting technology.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:roshansillicon@gmail.com"
            className="rounded-xl bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-500"
          >
            Get in Touch
          </a>
          <a
            href="https://github.com/roshanjena7"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-white/20 px-7 py-3 font-semibold transition hover:bg-white/10"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/roshanjena7/"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-white/20 px-7 py-3 font-semibold transition hover:bg-white/10"
          >
            LinkedIn
          </a>
        </div>

        <div className="mt-7 space-y-2 text-sm text-slate-400">
          <p>📍 Odisha, India</p>
          <p>
            📧 <a href="mailto:roshansillicon@gmail.com" className="transition hover:text-blue-400">
              roshansillicon@gmail.com
            </a>
          </p>
          <p>
            📞 <a href="tel:+916371020732" className="transition hover:text-blue-400">
              +91 63710 20732
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 Roshan Jena. Designed and built with Next.js.
      </footer>
    </main>
  );
}
