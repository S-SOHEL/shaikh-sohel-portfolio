import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const PROJECTS = [
  {
    title: "🌍 WanderLust — Booking Website",
    desc: "Full-stack Airbnb-inspired property listing and booking platform featuring user authentication, listing CRUD, image uploads, interactive maps, reviews, and persistent sessions.",
    ss: "/projects/Rbn Hotel Webside.png",
    tech: ["Node.js", "Express", "MongoDB", "EJS", "Passport.js", "Cloudinary", "Mapbox"],
    live: "https://wanderlust-ir14.onrender.com/listings",
    code: "https://github.com/S-SOHEL/WanderLust-a-Booking-Website",
  },
  {
    title: "🗺️ Google Maps Scraper Dashboard",
    desc: "Full-stack Google Maps business lead scraping dashboard with scraping history, lead management statuses, search, filtering, pagination, and CSV/XLSX exports.",
    ss: "/projects/google-maps-scraper-dashboard.png",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Docker", "ExcelJS"],
    live: null,
    code: "https://github.com/S-SOHEL/google-maps-scraper-dashboard",
  },
  {
    title: "💪 Niwara Gym Website",
    desc: "Modern responsive gym website with service showcases, gallery lightbox, BMI calculator, Google reviews, and 1-day VIP trial membership enquiry experience.",
    ss: "/projects/niwara-gym.jpg",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion", "Swiper"],
    live: "https://niwaragym.netlify.app/",
    code: "https://github.com/S-SOHEL/Niwara-Gym",
  },
  {
    title: "💼 Simple Professional Portfolio",
    desc: "Personal portfolio built with React, TypeScript, Vite, and Tailwind CSS, featuring a profile header, Projects, About, and Connect sections, and smooth animations.",
    ss: "/projects/simple-professional-portfolio.png",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion"],
    live: "https://s-sohel.netlify.app/",
    code: "https://github.com/S-SOHEL/Simple-Professional-Portfolio",
  },
  {
    title: "✅ To-Do List",
    desc: "Lightweight browser-based task manager with adding, completing, double-click editing, deleting, and localStorage persistence.",
    ss: "/projects/Tic-Tac-Toe.png",
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    live: null,
    code: "https://github.com/S-SOHEL/to-do-list",
  },
  {
    title: "🎵 Spotify Clone",
    desc: "Spotify-inspired music player UI with sidebar navigation, library, recently played and trending music cards, and bottom player layout.",
    ss: "/projects/Spotify-Clone.png",
    tech: ["HTML", "CSS", "Font Awesome"],
    live: null,
    code: "https://github.com/S-SOHEL/PROJECTS/tree/main/FRONTEND/Spotify%20Clone",
  },
];

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <div
        className="card"
        style={{
          background: "rgba(255,255,255,0.03)",
          borderRadius: 16,
          padding: 30,
        }}
      >
        <motion.h2
          className="text-4xl font-semibold text-cyan-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          🚀 Projects
        </motion.h2>

        <p className="text-gray-400 mb-10">
          A collection of my development work — MERN stack apps, UI clones, and creative projects.
        </p>

        <div
          className="projects-grid"
          style={{
            display: "grid",
            gap: 24,
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          }}
        >
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              style={{
                background:
                  "linear-gradient(145deg, rgba(20,20,20,0.9), rgba(10,10,10,0.9))",
                border: "1px solid rgba(0,255,255,0.1)",
                borderRadius: 16,
                padding: 16,
                overflow: "hidden",
                boxShadow: "0 0 20px rgba(0,255,255,0.08)",
              }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                style={{ borderRadius: 12, overflow: "hidden" }}
              >
                <img
                  src={p.ss}
                  alt={p.title}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: 12,
                  }}
                />
              </motion.div>

              <div style={{ marginTop: 12 }}>
                <h3 style={{ fontSize: 18, color: "#0ea5e9", marginBottom: 6 }}>
                  {p.title}
                </h3>

                <p
                  style={{
                    fontSize: 14,
                    color: "#bbb",
                    marginBottom: 8,
                    lineHeight: 1.6,
                  }}
                >
                  {p.desc}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 6,
                    marginBottom: 10,
                  }}
                >
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: "rgba(0,255,255,0.05)",
                        border: "1px solid rgba(0,255,255,0.1)",
                        padding: "3px 8px",
                        borderRadius: 6,
                        fontSize: 12,
                        color: "#aaf",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "flex-end",
                    gap: 10,
                  }}
                >
                  {p.code && (
                    <motion.a
                      href={p.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.08 }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        background: "rgba(255,255,255,0.05)",
                        color: "#0ea5e9",
                        padding: "6px 12px",
                        borderRadius: 8,
                        fontSize: 13,
                        border: "1px solid rgba(0,255,255,0.1)",
                        textDecoration: "none",
                      }}
                    >
                      <Github size={14} /> View Source Code
                    </motion.a>
                  )}

                  {p.live && (
                    <motion.a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.08 }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        background:
                          "linear-gradient(90deg, #06b6d4, #0891b2)",
                        color: "#fff",
                        padding: "6px 12px",
                        borderRadius: 8,
                        fontSize: 13,
                        textDecoration: "none",
                      }}
                    >
                      <ExternalLink size={14} /> View Live Demo
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
