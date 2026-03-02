"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Particles from "@tsparticles/react";
import { loadSlim } from "tsparticles-slim";
import { useCallback, useEffect } from "react";

export default function Home() {

  const particlesInit = useCallback(async (engine: any) => {
    await loadSlim(engine);
  }, []);

  // Cursor glow effect (React-safe version)
  useEffect(() => {
    const glow = document.getElementById("cursor-glow");

    const moveGlow = (e: MouseEvent) => {
      if (!glow) return;
      glow.style.left = e.clientX - 150 + "px";
      glow.style.top = e.clientY - 150 + "px";
    };

    document.addEventListener("mousemove", moveGlow);
    return () => document.removeEventListener("mousemove", moveGlow);
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-900 text-white overflow-hidden">

      {/* PARTICLES BACKGROUND */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: "transparent" },
          fpsLimit: 60,
          particles: {
            number: { value: 40 },
            color: { value: "#3b82f6" },
            links: {
              enable: true,
              color: "#3b82f6",
              distance: 140,
              opacity: 0.4,
            },
            move: { enable: true, speed: 1 },
            size: { value: 2 },
            opacity: { value: 0.4 },
          },
        }}
        className="absolute inset-0 -z-10"
      />

      {/* CURSOR GLOW */}
      <div
        id="cursor-glow"
        className="pointer-events-none fixed w-72 h-72 bg-blue-500/20 rounded-full blur-3xl z-30"
      />

      {/* HERO */}
      <section className="max-w-6xl mx-auto text-center py-24 px-6">

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <Image
            src="/profile.png"
            alt="Roshan Jena"
            width={170}
            height={170}
            className="rounded-full border-4 border-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.6)]"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Roshan Jena
        </motion.h1>

        <p className="text-xl text-slate-300 mb-6">
          Full Stack Developer • Robotics • AI • IoT
        </p>

        <div className="text-slate-400 space-y-1">
          <p>📧 roshansillicon@gmail.com</p>
          <p>📞 +91 63710 20732</p>
          <p>📍 Odisha, India</p>
        </div>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">

          <motion.a
            whileHover={{ scale: 1.1 }}
            href="/resume.pdf"
            download
            className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl font-medium shadow-lg"
          >
            Download Resume
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1 }}
            href="https://github.com/roshanjena7"
            target="_blank"
            className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-xl"
          >
            GitHub
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1 }}
            href="https://www.linkedin.com/in/roshanjena7/"
            target="_blank"
            className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-xl"
          >
            LinkedIn
          </motion.a>

        </div>
      </section>

      {/* ABOUT */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto py-20 px-6 text-center"
      >
        <h2 className="text-3xl font-semibold mb-6">About Me</h2>

        <p className="text-slate-300 text-lg leading-relaxed">
          I am a 3rd-year Electrical Engineering student passionate about
          Full Stack Development, Robotics, Artificial Intelligence, EV Design,
          and IoT systems.
        </p>
      </motion.section>

      {/* SKILLS */}
      <section className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-semibold mb-12 text-center">Skills</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Full Stack Development",
            "UI/UX Design",
            "SEO Optimization",
            "MATLAB & Simulink",
            "EV Design",
            "IoT Research",
          ].map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl text-center"
            >
              <p className="text-lg font-medium">{skill}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-semibold mb-12 text-center">Projects</h2>

        <div className="grid md:grid-cols-2 gap-10">

          <motion.div
            whileHover={{ scale: 1.04 }}
            className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl"
          >
            <img
              src="/fake-news.png"
              className="rounded-xl mb-4 w-full h-56 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">
              AI Fake News Detection
            </h3>
            <p className="text-slate-300">
              AI-based system using Machine Learning & NLP.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.04 }}
            className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl"
          >
            <img
              src="/gesture-control.png"
              className="rounded-xl mb-4 w-full h-56 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">
              AI Gesture Control using MATLAB
            </h3>
            <p className="text-slate-300">
              Gesture recognition system using MATLAB & Computer Vision.
            </p>
          </motion.div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 border-t border-white/10 text-slate-400">
        © 2026 Roshan Jena • Built with Next.js
      </footer>

    </div>
  );
}