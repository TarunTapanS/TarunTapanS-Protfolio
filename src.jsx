import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { SylvaLivingWorldScene } from "@designcodeio/threeui";

const PROFILE = {
  name: "Tarun Tapan S",
  brand: "Tarun Tapan S",
  brandMark: "T.",
  role: "CSE Student · Aspiring Software Developer",
  institution: "Atria Institute of Technology",
  location: "Bengaluru, India",
  email: "taruntapan007@gmail.com",
  photo: "/profile.jpg",
  github: "https://github.com/TarunTapanS",
  linkedin: "https://www.linkedin.com/in/tarun-tapan-s-a17064370",
};

const SKILLS = [
  { name: "C Programming", level: "Learning", icon: "⌘" },
  { name: "Python", level: "Learning", icon: "Py" },
  { name: "HTML & CSS", level: "Building", icon: "〈〉" },
  { name: "JavaScript", level: "Building", icon: "JS" },
  { name: "React", level: "Exploring", icon: "⚛" },
  { name: "SQL", level: "Exploring", icon: "SQL" },
  { name: "Git & GitHub", level: "Using", icon: "⑂" },
  { name: "Data Structures", level: "Learning", icon: "▦" },
];

const PROJECT_FILTERS = [
  "All",
  "Full-Stack & Safeguarding",
  "Frontend & 3D",
  "Hackathons & Experiments",
];

// Add future public or private projects directly to this array.
const PROJECTS = [
  {
    number: "01",
    name: "DreamConnect",
    group: "Full-Stack & Safeguarding",
    category: "ASIP Task 3 · Team TECH VORTEX",
    description:
      "Safeguarding-first alumni and mentor network built as an educational prototype at Atria Institute of Technology for challenge partner Dream a Dream. Combines a Day/Night nature-inspired UI with a 3-phase workflow for Monthly Digests, double-gated moderated help requests, and a vetted resource library.",
    highlights: [
      "Day Mode & Night Mode nature UI with aurora ribbons, clouds, stars, fireflies, and reduced-motion fallbacks.",
      "Monthly Digest composer with preview, field visibility toggles, publishing, and 8 curated categories.",
      "Double-gated moderated help request pipeline ensuring mentors and mentees only view approved threads.",
      "Trusted Resource Library with follow-up timelines, helpfulness feedback, and one-click role switching.",
    ],
    tags: ["React 19", "TypeScript", "Tailwind CSS", "Supabase", "Three.js", "Framer Motion", "GSAP", "Vitest"],
    link: "https://github.com/TarunTapanS/alumni-and-mentor-network",
    repoLabel: "View DreamConnect repo ↗",
    live: "https://asip-project.vercel.app",
    featured: true,
    badge: "Live Demo · Flagship",
  },
  {
    number: "02",
    name: "3D Developer Portfolio",
    group: "Frontend & 3D",
    category: "Personal Site · Living World UI",
    description:
      "My personal developer portfolio pairing an atmospheric emerald Sylva living-world 3D backdrop with glassmorphic cards, category-filtered project browsing, quick-view project details, copy-to-clipboard email actions, and mobile-first navigation.",
    highlights: [
      "Atmospheric dark emerald palette paired with DM Mono and Manrope typography.",
      "Real-time 3D living-world canvas backdrop powered by Three.js and @designcodeio/threeui.",
      "Category filtering, scroll-triggered section reveals, and keyboard-accessible quick-view modal.",
      "Fully responsive layout respecting prefers-reduced-motion accessibility settings.",
    ],
    tags: ["React", "Vite", "Three.js", "@designcodeio/threeui", "CSS3"],
    link: "https://github.com/TarunTapanS/TarunTapanS-Protfolio",
    repoLabel: "View Portfolio repo ↗",
    featured: true,
    badge: "This Site",
  },
  {
    number: "03",
    name: "Cypher",
    group: "Hackathons & Experiments",
    category: "Hackathon · Repository Workspace",
    description:
      "Public GitHub repository initialized for Cypher. Source code and project write-up are being prepared — check back on GitHub as development updates are pushed.",
    highlights: [
      "Active repository slot synced with github.com/TarunTapanS/Cypher.",
      "Ready to populate with architecture details, stack badges, and live deployment link once pushed.",
    ],
    tags: ["GitHub", "Collaboration", "In Progress"],
    link: "https://github.com/TarunTapanS/Cypher",
    repoLabel: "View Cypher repo ↗",
    badge: "In Progress",
  },
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  --bg: #07110b;
  --panel: rgba(12, 26, 16, .74);
  --line: rgba(190, 255, 201, .16);
  --green: #a4ffb5;
  --muted: #a4b8a8;
  --white: #f2fff4;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 90px; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--white);
  font-family: 'Manrope', sans-serif;
}
a { color: inherit; text-decoration: none; }
button, a { -webkit-tap-highlight-color: transparent; }
button { font: inherit; }
::selection { background: var(--green); color: #07110b; }

.portfolio { position: relative; min-height: 100vh; isolation: isolate; overflow-x: clip; }
.world {
  position: fixed;
  inset: 0;
  z-index: -3;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 15%, #284a2c 0%, transparent 55%),
    linear-gradient(140deg, #0b2412, #07110b 70%);
}
.world > div { width: 100%; height: 100%; }
.world canvas { width: 100% !important; height: 100% !important; }
.world-shade {
  position: fixed;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  background:
    linear-gradient(180deg, rgba(5,18,7,.16), rgba(5,18,7,.30) 45%, rgba(5,18,7,.76)),
    linear-gradient(90deg, rgba(5,18,7,.48), rgba(5,18,7,.14) 60%, rgba(5,18,7,.24));
}
.noise {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: .075;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.4'/%3E%3C/svg%3E");
}
.container { width: min(1120px, calc(100% - 40px)); margin: auto; }
.nav-wrap {
  position: fixed; top: 14px; left: 0; right: 0; z-index: 20;
  padding: 0 20px;
}
.nav {
  max-width: 1120px; margin: auto; min-height: 60px; padding: 10px 14px;
  display: flex; align-items: center; justify-content: space-between; gap: 18px;
  border: 1px solid var(--line); border-radius: 18px;
  background: rgba(7, 17, 10, .80); backdrop-filter: blur(22px);
  box-shadow: 0 12px 40px rgba(0,0,0,.22);
}
.brand { display: flex; align-items: center; gap: 10px; font-weight: 800; letter-spacing: .04em; }
.brand-icon {
  width: 35px; height: 35px; display: grid; place-items: center;
  border-radius: 12px; background: var(--green); color: #07110b; font-size: 14px;
}
.nav-links { display: flex; align-items: center; gap: 22px; font-size: 12px; color: #c4d4c7; }
.nav-links a { transition: color .2s ease; }
.nav-links a:hover { color: var(--green); }
.nav-links .nav-contact {
  border: 1px solid var(--line); padding: 9px 14px; border-radius: 30px;
  transition: border-color .2s ease, background .2s ease, color .2s ease;
}
.nav-links .nav-contact:hover {
  border-color: var(--green); background: rgba(164,255,181,.12); color: var(--green);
}
.menu-toggle {
  display: none; color: var(--white); background: transparent;
  border: 1px solid var(--line); border-radius: 10px; padding: 8px 12px; cursor: pointer;
}
.hero {
  min-height: 100svh; display: grid; align-items: center;
  padding: 125px 0 70px;
}
.hero-grid { display: grid; grid-template-columns: 1.15fr .85fr; gap: 60px; align-items: center; }
.eyebrow {
  display: inline-flex; align-items: center; gap: 9px;
  padding: 9px 13px; border: 1px solid rgba(164,255,181,.28);
  background: rgba(8,32,14,.58); border-radius: 30px;
  font: 10px 'DM Mono', monospace; letter-spacing: .09em;
  text-transform: uppercase; color: #d5ffe0;
}
.pulse {
  width: 7px; height: 7px; background: var(--green); border-radius: 50%;
  box-shadow: 0 0 15px var(--green); animation: pulse 2s infinite;
}
h1 {
  margin: 26px 0 20px; font-size: clamp(46px, 6.8vw, 84px);
  line-height: 1.01; letter-spacing: -.065em; font-weight: 800;
}
h1 span { display: block; color: var(--green); }
.hero-copy { color: #d0ddd2; max-width: 590px; font-size: 15px; line-height: 1.9; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 13px 18px; border-radius: 13px; border: 1px solid var(--line);
  font-size: 12px; font-weight: 800; cursor: pointer; color: var(--white);
  transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}
.btn-primary { color: #07110b; background: var(--green); border-color: var(--green); }
.btn-secondary { background: rgba(7,17,10,.54); }
.btn-secondary:hover { border-color: rgba(164,255,181,.48); }
.btn:hover { transform: translateY(-3px); box-shadow: 0 10px 28px rgba(164,255,181,.14); }
.meta { display: flex; flex-wrap: wrap; gap: 20px; margin-top: 28px; color: #d0ddd2; font-size: 11px; }
.meta span { display: inline-flex; gap: 7px; align-items: center; }

.portrait-card {
  position: relative; max-width: 390px; width: 100%; justify-self: end;
  padding: 10px; border-radius: 30px; border: 1px solid rgba(164,255,181,.48);
  background: linear-gradient(145deg, rgba(164,255,181,.14), rgba(7,17,10,.58));
  box-shadow: 0 0 70px rgba(75,185,95,.15), inset 0 0 30px rgba(164,255,181,.04);
  animation: float 6s ease-in-out infinite;
}
.portrait-frame {
  position: relative; height: 460px; overflow: hidden;
  border-radius: 22px; background: #102418;
}
.portrait-frame::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(180deg, rgba(7,17,11,0) 58%, rgba(7,17,11,.55) 100%);
}
.portrait {
  width: 100%; height: 100%; object-fit: cover; object-position: center 15%; display: block;
}
.portrait-caption {
  position: absolute; bottom: 13px; left: 13px; right: 13px; z-index: 1;
  padding: 15px 16px; border: 1px solid rgba(255,255,255,.14);
  border-radius: 15px; background: rgba(5,16,8,.82); backdrop-filter: blur(15px);
}
.portrait-caption strong { display: block; font-size: 14px; }
.portrait-caption small { display: block; margin-top: 4px; color: #b5cbb9; font-size: 11px; }
.floating-label {
  position: absolute; top: 24px; right: -18px; padding: 11px 14px;
  border-radius: 13px; border: 1px solid var(--line);
  background: rgba(7,17,10,.92); font-size: 10px; font-weight: 800; color: var(--green);
  box-shadow: 0 10px 28px rgba(0,0,0,.32);
}

.section { padding: 96px 0; }
.section-head { display: flex; justify-content: space-between; align-items: end; gap: 20px; margin-bottom: 36px; }
.kicker { color: var(--green); font: 11px 'DM Mono', monospace; letter-spacing: .14em; text-transform: uppercase; }
h2 { margin: 12px 0 0; font-size: clamp(32px, 4vw, 52px); letter-spacing: -.055em; line-height: 1.08; }
.section-intro { max-width: 540px; color: var(--muted); line-height: 1.85; font-size: 13px; }
.panel {
  border: 1px solid var(--line); background: var(--panel);
  backdrop-filter: blur(18px); border-radius: 23px;
}
.about-grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: 20px; }
.about-main { padding: 30px; }
.about-main p { color: #c3d2c6; line-height: 1.95; font-size: 13px; margin: 14px 0; }
.stats { display: grid; grid-template-columns: repeat(2,1fr); gap: 12px; }
.stat { padding: 23px; transition: border-color .25s ease, transform .25s ease; }
.stat:hover { border-color: rgba(164,255,181,.38); transform: translateY(-3px); }
.stat strong { display: block; font-size: 26px; color: var(--green); letter-spacing: -.05em; }
.stat span { display: block; margin-top: 8px; color: var(--muted); font-size: 11px; line-height: 1.6; }
.skill-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 13px; }
.skill {
  padding: 20px; border: 1px solid var(--line); border-radius: 16px;
  background: rgba(9,24,13,.70); backdrop-filter: blur(12px); transition: .25s ease;
}
.skill:hover { transform: translateY(-5px); border-color: rgba(164,255,181,.5); }
.skill-icon { color: var(--green); font-size: 19px; font-family: 'DM Mono', monospace; }
.skill strong { display: block; margin-top: 14px; font-size: 12.5px; }
.skill small { display: block; margin-top: 6px; color: var(--muted); font-size: 10.5px; }

.filter-bar { display: flex; flex-wrap: wrap; gap: 9px; margin-bottom: 24px; }
.filter-btn {
  padding: 9px 15px; border-radius: 999px; border: 1px solid var(--line);
  background: rgba(9,24,13,.66); color: var(--muted); font-size: 11px;
  font-weight: 700; cursor: pointer; transition: .2s ease;
}
.filter-btn:hover { border-color: rgba(164,255,181,.45); color: var(--white); }
.filter-btn.active { background: var(--green); color: #07110b; border-color: var(--green); }

.project-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 16px; }
.project {
  position: relative; display: flex; flex-direction: column; padding: 26px;
  border: 1px solid var(--line); border-radius: 20px;
  background: rgba(9,24,13,.78); backdrop-filter: blur(14px); overflow: hidden;
  transition: transform .3s ease, border-color .3s ease;
}
.project.featured {
  border-color: rgba(164,255,181,.34);
  background: linear-gradient(155deg, rgba(164,255,181,.09), rgba(9,24,13,.84) 48%);
}
.project::before {
  content: ""; position: absolute; width: 180px; height: 180px;
  right: -100px; top: -100px; border-radius: 50%; pointer-events: none;
  background: rgba(164,255,181,.09); filter: blur(12px);
}
.project:hover { transform: translateY(-5px); border-color: rgba(164,255,181,.48); }
.project-top { display: flex; justify-content: space-between; gap: 12px; align-items: center; }
.project-meta-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
.project-number { color: var(--green); font: 12px 'DM Mono', monospace; }
.project-badge {
  padding: 4px 9px; border-radius: 999px; background: rgba(164,255,181,.14);
  border: 1px solid rgba(164,255,181,.34); color: var(--green);
  font: 9px 'DM Mono', monospace; text-transform: uppercase; letter-spacing: .06em;
}
.project-category { color: var(--muted); font-size: 10px; text-align: right; }
.project h3 { font-size: 22px; margin: 20px 0 10px; letter-spacing: -.04em; }
.project p { flex: 1; min-height: 70px; color: #b8cabb; font-size: 12.5px; line-height: 1.85; margin: 0; }
.tags { display: flex; flex-wrap: wrap; gap: 7px; margin: 18px 0 22px; }
.tag { padding: 6px 10px; border: 1px solid var(--line); border-radius: 20px; color: #c8e4ce; font-size: 10px; }
.project-links { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-top: auto; }
.project-link {
  display: inline-flex; gap: 6px; align-items: center; color: var(--green);
  font-size: 11px; font-weight: 800; background: transparent; border: 0; padding: 0; cursor: pointer;
}
.project-link:hover { text-decoration: underline; text-underline-offset: 4px; }
.project-live {
  display: inline-flex; gap: 6px; align-items: center; padding: 6px 12px;
  border-radius: 999px; background: rgba(164,255,181,.14);
  border: 1px solid rgba(164,255,181,.38); color: var(--green);
  font-size: 11px; font-weight: 800; transition: .2s ease;
}
.project-live:hover { background: var(--green); color: #07110b; }

.timeline { display: grid; grid-template-columns: 20px 1fr; gap: 18px; max-width: 760px; }
.timeline-line { position: relative; display: flex; justify-content: center; }
.timeline-line::before { content: ""; position: absolute; top: 10px; bottom: -20px; width: 1px; background: rgba(164,255,181,.3); }
.timeline-dot { position: relative; width: 11px; height: 11px; margin-top: 6px; border-radius: 50%; background: var(--green); box-shadow: 0 0 15px rgba(164,255,181,.55); }
.timeline-card { padding: 26px; }
.timeline-card h3 { margin: 0 0 8px; font-size: 18px; }
.timeline-card p { margin: 0 0 10px; color: var(--muted); font-size: 12.5px; line-height: 1.85; }
.timeline-card p:last-child { margin-bottom: 0; }
.timeline-card small { display: block; margin-bottom: 10px; color: var(--green); font: 10px 'DM Mono', monospace; letter-spacing: .08em; }

.contact-panel {
  padding: clamp(28px, 5vw, 56px); text-align: center;
  background: radial-gradient(ellipse at top, rgba(65,132,74,.22), transparent 65%), var(--panel);
}
.contact-panel h2 { max-width: 670px; margin: 15px auto; }
.contact-panel p { max-width: 560px; margin: 0 auto; color: var(--muted); font-size: 13px; line-height: 1.9; }
.contact-links { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.email-pill {
  display: inline-flex; align-items: center; gap: 10px; margin-top: 22px;
  padding: 9px 15px; border-radius: 999px; border: 1px solid var(--line);
  background: rgba(7,17,10,.55); font: 11.5px 'DM Mono', monospace; color: #d5ffe0;
}
.copy-status { color: var(--green); font-size: 11px; margin-left: 4px; }

.modal-backdrop {
  position: fixed; inset: 0; z-index: 50; display: grid; place-items: center;
  padding: 20px; background: rgba(3,9,5,.76); backdrop-filter: blur(10px);
}
.modal {
  position: relative; width: min(640px, 100%); max-height: 90vh; overflow-y: auto;
  padding: 30px; border-radius: 24px; border: 1px solid rgba(164,255,181,.32);
  background: rgba(9,22,13,.96); box-shadow: 0 24px 80px rgba(0,0,0,.55);
}
.modal-close {
  position: absolute; top: 18px; right: 18px; width: 34px; height: 34px;
  border-radius: 50%; border: 1px solid var(--line); background: rgba(7,17,10,.8);
  color: var(--white); cursor: pointer; font-size: 14px;
}
.modal-close:hover { border-color: var(--green); color: var(--green); }
.modal h3 { margin: 14px 0 10px; font-size: 28px; letter-spacing: -.04em; }
.modal p { color: #c4d4c7; font-size: 13px; line-height: 1.85; }
.modal ul { margin: 16px 0 20px; padding-left: 18px; color: #c3d2c6; font-size: 12.5px; line-height: 1.8; }
.modal li { margin-bottom: 6px; }

.footer {
  padding: 28px 0; border-top: 1px solid var(--line);
  color: var(--muted); font-size: 11px;
}
.footer-inner { display: flex; justify-content: space-between; align-items: center; gap: 15px; flex-wrap: wrap; }
.socials { display: flex; flex-wrap: wrap; gap: 18px; }
.socials a:hover { color: var(--green); }

.reveal { opacity: 0; transform: translateY(22px); transition: opacity .7s ease, transform .7s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
.back-top {
  position: fixed; bottom: 20px; right: 20px; z-index: 15;
  width: 43px; height: 43px; border-radius: 50%; border: 1px solid var(--line);
  background: rgba(7,17,10,.85); color: var(--green); cursor: pointer;
  backdrop-filter: blur(12px); transition: transform .2s ease, border-color .2s ease;
}
.back-top:hover { transform: translateY(-3px); border-color: var(--green); }

@keyframes pulse { 50% { opacity: .4; transform: scale(.8); } }
@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@media (max-width: 850px) {
  .hero-grid { grid-template-columns: 1fr .82fr; gap: 28px; }
  .portrait-frame { height: 375px; }
  .skill-grid { grid-template-columns: repeat(2,1fr); }
  .nav-links { gap: 12px; }
}
@media (max-width: 650px) {
  .container { width: calc(100% - 30px); }
  .nav-wrap { top: 8px; padding: 0 10px; }
  .nav { min-height: 54px; }
  .menu-toggle { display: block; }
  .nav-links {
    display: none; position: absolute; top: 63px; left: 10px; right: 10px;
    padding: 18px; flex-direction: column; align-items: stretch; gap: 0;
    background: rgba(7,17,10,.97); border: 1px solid var(--line);
    border-radius: 16px; backdrop-filter: blur(20px);
  }
  .nav-links.open { display: flex; }
  .nav-links a { padding: 13px 8px; }
  .hero { padding: 112px 0 50px; }
  .hero-grid { grid-template-columns: 1fr; gap: 38px; }
  h1 { font-size: clamp(42px, 12.5vw, 66px); }
  .hero-copy { font-size: 13.5px; }
  .portrait-card { justify-self: center; max-width: 330px; }
  .portrait-frame { height: 390px; }
  .floating-label { right: -6px; }
  .section { padding: 68px 0; }
  .section-head { display: block; }
  .about-grid, .project-grid { grid-template-columns: 1fr; }
  .about-main { padding: 23px; }
  .stats { gap: 9px; }
  .stat { padding: 17px; }
  .project p { min-height: auto; }
  .meta { gap: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
  .reveal { opacity: 1; transform: none; }
}
`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.group === activeFilter);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal:not(.visible)");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <style>{styles}</style>

      <div className="world" aria-hidden="true">
        <SylvaLivingWorldScene />
      </div>
      <div className="world-shade" />
      <div className="noise" />

      <div className="nav-wrap">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-icon">{PROFILE.brandMark}</span>
            <span>{PROFILE.brand}</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {[
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Education", "#education"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a
              className="nav-contact"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              GitHub ↗
            </a>
            <a
              className="nav-contact"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              LinkedIn ↗
            </a>
          </div>
        </nav>
      </div>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                <span className="pulse" />
                {PROFILE.role}
              </div>
              <h1>
                Hello, I&apos;m
                <span>{PROFILE.name}.</span>
              </h1>
              <p className="hero-copy">
                I&apos;m a CSE student at {PROFILE.institution},
                Bengaluru, passionate about building thoughtful web
                applications, safeguarding-first platforms, interactive 3D
                interfaces, and turning ideas into reliable software.
              </p>
              <div className="actions">
                <a className="btn btn-primary" href="#projects">
                  Explore my work ↘
                </a>
                <a
                  className="btn btn-secondary"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  className="btn btn-secondary"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
                <a className="btn btn-secondary" href="#contact">
                  Contact me →
                </a>
              </div>
              <div className="meta">
                <span>📍 {PROFILE.location}</span>
                <span>🎓 CSE · {PROFILE.institution}</span>
                <span>✳ Always learning</span>
              </div>
            </div>

            <div className="portrait-card">
              <div className="portrait-frame">
                <img
                  className="portrait"
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <div className="portrait-caption">
                  <strong>{PROFILE.name}</strong>
                  <small>CSE Student · {PROFILE.institution}</small>
                </div>
              </div>
              <div className="floating-label">✦ Building my future</div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="kicker">01 / About me</div>
                <h2>Curious mind.<br />Builder&apos;s mindset.</h2>
              </div>
              <p className="section-intro">
                Combining engineering fundamentals with hands-on collaboration
                to ship clean, accessible, and user-centered web applications.
              </p>
            </div>
            <div className="about-grid reveal">
              <div className="panel about-main">
                <div className="kicker">My journey</div>
                <p>
                  I am a CSE engineering student who enjoys exploring how
                  software solves real problems. My interests include web
                  development, Python, data structures, AI-powered ideas, and
                  building useful applications.
                </p>
                <p>
                  I learn by experimenting, debugging, collaborating through
                  GitHub, and improving projects step by step. My current goal
                  is to strengthen my fundamentals and build a portfolio of
                  projects that demonstrate practical engineering skills.
                </p>
                <a className="project-link" href="#projects">
                  See what I&apos;m building ↗
                </a>
              </div>
              <div className="stats">
                <div className="panel stat">
                  <strong>01</strong>
                  <span>Computer Science Engineering</span>
                </div>
                <div className="panel stat">
                  <strong>AI + Web</strong>
                  <span>Areas I&apos;m exploring</span>
                </div>
                <div className="panel stat">
                  <strong>Build</strong>
                  <span>Learn by creating projects</span>
                </div>
                <div className="panel stat">
                  <strong>Grow</strong>
                  <span>Consistent learning mindset</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="kicker">02 / Technical toolkit</div>
                <h2>Skills I&apos;m growing.</h2>
              </div>
              <p className="section-intro">
                A snapshot of the technologies I have been learning and
                experimenting with. Skill levels are intentionally described
                as learning stages, not certifications.
              </p>
            </div>
            <div className="skill-grid reveal">
              {SKILLS.map((skill) => (
                <div className="skill" key={skill.name}>
                  <span className="skill-icon">{skill.icon}</span>
                  <strong>{skill.name}</strong>
                  <small>{skill.level}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="kicker">03 / Selected work ({PROJECTS.length})</div>
                <h2>Ideas into projects.</h2>
              </div>
              <p className="section-intro">
                Verified projects from my GitHub profile — spanning full-stack
                safeguarding platforms, 3D web portfolios, and active repos.
              </p>
            </div>
            <div className="filter-bar reveal" role="tablist" aria-label="Project categories">
              {PROJECT_FILTERS.map((filter) => {
                const count =
                  filter === "All"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.group === filter).length;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === filter}
                    className={`filter-btn ${activeFilter === filter ? "active" : ""}`}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter} ({count})
                  </button>
                );
              })}
            </div>
            <div className="project-grid">
              {filteredProjects.map((project) => (
                <article
                  className={`project reveal ${project.featured ? "featured" : ""}`}
                  key={project.number}
                >
                  <div className="project-top">
                    <span className="project-number">/ {project.number}</span>
                    <div className="project-meta-right">
                      {project.badge && (
                        <span className="project-badge">{project.badge}</span>
                      )}
                      <span className="project-category">{project.category}</span>
                    </div>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.live && (
                      <a
                        className="project-live"
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Demo ↗
                      </a>
                    )}
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.repoLabel || "GitHub Repo ↗"}
                    </a>
                    <button
                      type="button"
                      className="project-link"
                      onClick={() => setSelectedProject(project)}
                    >
                      Quick View +
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="education">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <div className="kicker">04 / Education</div>
                <h2>The foundation.</h2>
              </div>
            </div>
            <div className="timeline reveal">
              <div className="timeline-line">
                <span className="timeline-dot" />
              </div>
              <div className="panel timeline-card">
                <small>ENGINEERING · CURRENT</small>
                <h3>B.E. Computer Science and Engineering</h3>
                <p>
                  {PROFILE.institution}<br />
                  Bengaluru, Karnataka, India
                </p>
                <p>
                  Focus areas: programming fundamentals, data structures,
                  software development, web technologies, and AI exploration.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <div className="panel contact-panel reveal">
              <div className="kicker">05 / Let&apos;s connect</div>
              <h2>Have an idea?<br />Let&apos;s build something meaningful.</h2>
              <p>
                I&apos;m open to collaboration, hackathons, student projects,
                learning opportunities, and connecting with fellow developers
                and builders.
              </p>
              <div className="contact-links">
                <a
                  className="btn btn-primary"
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent("Portfolio Inquiry")}`}
                >
                  ✉ Email me
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCopyEmail}
                >
                  {copied ? "✓ Copied email" : "Copy email"}
                </button>
                <a
                  className="btn btn-secondary"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  className="btn btn-secondary"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>
              <a
                className="email-pill"
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent("Portfolio Inquiry")}`}
              >
                <span>{PROFILE.email}</span>
                {copied && <span className="copy-status">Copied!</span>}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {PROFILE.name} · Crafted with curiosity.</span>
          <div className="socials">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={`mailto:${PROFILE.email}`}>Email ↗</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              ✕
            </button>
            <div className="kicker">
              / {selectedProject.number} · {selectedProject.category}
            </div>
            <h3 id="modal-project-title">{selectedProject.name}</h3>
            <p>{selectedProject.description}</p>
            {selectedProject.highlights && (
              <ul>
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <div className="tags">
              {selectedProject.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-links">
              {selectedProject.live && (
                <a
                  className="btn btn-primary"
                  href={selectedProject.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Live Demo ↗
                </a>
              )}
              <a
                className="btn btn-secondary"
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
              >
                {selectedProject.repoLabel || "View on GitHub ↗"}
              </a>
            </div>
          </div>
        </div>
      )}

      {showTop && (
        <button
          type="button"
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
