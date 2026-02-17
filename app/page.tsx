"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Mail, Code2, Cpu, BrainCircuit, Sparkles, ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";

// --- DATA ---
const projects = [
  {
    title: "IoT Vending Machine",
    description: "Rancang bangun sistem mesin penjual otomatis berbasis mikrokontroler dengan integrasi sistem pembayaran digital dan monitoring stok secara real-time.",
    tech: ["C++", "Arduino", "ESP32"],
    image: "/vanding-machine.jpeg",
    icon: <Cpu size={20} className="text-blue-400" />,
    link: "#"
  },
  {
    title: "Web Service Bank Mini",
    description: "Transformasi digital sistem layanan nasabah dengan mengonversi buku panduan konvensional menjadi aplikasi mobile yang interaktif.",
    tech: ["Laravel", "JWT", "Android Studio"],
    image: "/dashboard.jpeg",
    icon: <Code2 size={20} className="text-purple-400" />,
    link: "#"
  },
  {
    title: "Klasifikasi Daun Durian",
    description: "Implementasi Image Processing dengan ekstraksi fitur GLCM dan klasifikasi Support Vector Machine (SVM).",
    tech: ["Python", "OpenCV", "SVM"],
    image: "/daun-duiran.jpeg",
    icon: <BrainCircuit size={20} className="text-green-400" />,
    link: "#"
  },
];

const experiences = [
  {
    company: "BCA",
    role: "Intern – Corporate Strategy & Planning",
    period: "Juli 2025",
    description: "Berperan aktif dalam proses Quality Assurance (QA) untuk pengembangan aplikasi internal dan membantu input data budget ke dalam sistem.",
    type: "Work"
  },
  {
    company: "Lab ICT Budi Luhur",
    role: "Laboratorium Assistant",
    period: "2023 - 2027",
    description: "Mengelola operasional laboratorium, membantu praktikum mahasiswa, dan maintenance perangkat keras.",
    type: "Work"
  },
  {
    company: "Universitas Budi Luhur",
    role: "Sentiment Analysis Program",
    period: "Nov 2025",
    description: "Evaluasi komentar publik terhadap kasus korupsi Pertamina untuk UAS Mata Kuliah Analisis Sentimen.",
    type: "Academic"
  },
  {
    company: "Lab ICT Budi Luhur",
    role: "Web Attendance System",
    period: "Jan 2024",
    description: "Mengembangkan program absensi berbasis website sebagai bagian dari seleksi Asisten Lab.",
    type: "Project"
  },
  {
    company: "Independent Project",
    role: "Coffee Shop E-commerce",
    period: "Juni 2024",
    description: "Mengembangkan platform e-commerce sederhana menggunakan Laravel untuk tes seleksi Lab.",
    type: "Project"
  },
  {
    company: "Tax Center Budi Luhur",
    role: "Logo Designer",
    period: "April 2024",
    description: "Pembuatan identitas visual dan logo organisasi menggunakan Figma.",
    type: "Work"
  },
  {
    company: "PMB Budi Luhur",
    role: "Data Entry Specialist",
    period: "Okt 2024",
    description: "Entry data mahasiswa baru untuk efisiensi proses penerimaan mahasiswa baru (PMB).",
    type: "Work"
  },
];

const skills = ["React", "Laravel", "Tailwind CSS", "Node.js", "MySQL", "Figma", "Git", "Arduino", "Python", "PHP", "MS Office"];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020202] text-zinc-100 selection:bg-blue-500/30 overflow-x-hidden font-sans">

      {/* Background Decor */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[-5%] left-[-5%] w-[60%] h-[60%] bg-blue-600/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[60%] h-[60%] bg-purple-600/5 rounded-full blur-[120px] animate-pulse" />
      </div>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20">

        {/* --- HERO SECTION --- */}
        <section className="text-center mb-60 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-44 h-44 md:w-60 md:h-60 mx-auto mb-12"
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-xl opacity-20 animate-pulse"></div>
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 p-2 bg-[#020202]">
              <Image src="/foto-aku.jpeg" alt="Rayvano" fill className="rounded-full object-cover transition-all duration-700 hover:scale-105" priority />
            </div>
            <div className="absolute bottom-4 right-4 bg-zinc-900 border border-white/10 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-2xl backdrop-blur-md">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Live</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-[8rem] font-black mb-10 tracking-tighter uppercase italic leading-[0.8] md:leading-[0.75]"
          >
            <span className="bg-gradient-to-b from-white to-zinc-700 bg-clip-text text-transparent">
              Rayvano
            </span>
            <br />
            <span className="text-transparent stroke-text drop-shadow-2xl">
              Putra
            </span>
            <br />
            <span className="text-transparent stroke-text opacity-50">
              Pratama
            </span>
          </motion.h1>

          <div className="flex gap-4 justify-center mt-10">
            {[
              { icon: <Github size={20} />, href: "https://github.com/RayvanoPutra" },
              { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/rayvano-pratama-123740281/" },
              { icon: <Instagram size={20} />, href: "https://instagram.com/revanz__zz" },
              { icon: <Mail size={20} />, href: "https://mail.google.com/mail/?view=cm&fs=1&to=rayvanoputrapratama3@gmail.com" }
            ].map((social, i) => (
              <a key={i} href={social.href} target="_blank" className="p-4 bg-zinc-900/30 border border-white/5 rounded-2xl hover:bg-white hover:text-black hover:-translate-y-1 transition-all duration-300">
                {social.icon}
              </a>
            ))}
          </div>
        </section>

        {/* --- PROJECTS BENTO --- */}
        <section className="mb-60">
          <div className="flex items-end justify-between mb-16 px-2">
            <div>
              <p className="text-blue-500 font-mono text-xs mb-2 tracking-[0.3em] uppercase">01. Works</p>
              <h3 className="text-5xl font-black uppercase tracking-tighter italic leading-none">Selected Projects</h3>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div key={i} whileHover={{ y: -8 }} className="group relative bg-zinc-900/10 border border-white/5 p-8 rounded-[2.5rem] overflow-hidden">
                <div className="h-56 relative mb-8 rounded-[1.5rem] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                  <Image src={project.image} alt={project.title} fill className="object-cover scale-110 group-hover:scale-100 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {project.icon}
                      <h4 className="text-xl font-bold uppercase italic tracking-tight">{project.title}</h4>
                    </div>
                    <ExternalLink size={16} className="text-zinc-600 opacity-0 group-hover:opacity-100 transition-all" />
                  </div>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-8 h-20 line-clamp-4 font-light">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, j) => (
                      <span key={j} className="text-[9px] font-mono border border-zinc-800 px-3 py-1 rounded-full uppercase text-zinc-500 group-hover:border-zinc-700 transition-colors">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- EXPERIENCE BENTO GRID --- */}
        <section className="mb-60">
          <div className="flex items-end justify-between mb-16 px-2">
            <div>
              <p className="text-purple-500 font-mono text-xs mb-2 tracking-[0.3em] uppercase">02. Journey</p>
              <h3 className="text-5xl font-black uppercase tracking-tighter italic leading-none text-purple-500">Experience</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 0.98 }}
                className={`p-8 bg-zinc-900/10 border border-white/5 rounded-[2rem] hover:bg-zinc-900/30 transition-all flex flex-col justify-between ${i === 0 ? 'lg:col-span-2 lg:row-span-1 border-purple-500/20 bg-purple-500/5' : ''}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">{exp.period}</span>
                    <div className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-tighter ${exp.type === 'Work' ? 'bg-blue-500/10 text-blue-500' : 'bg-zinc-800 text-zinc-500'}`}>
                      {exp.type}
                    </div>
                  </div>
                  <h4 className={`font-bold uppercase tracking-tight italic leading-tight mb-2 ${i === 0 ? 'text-2xl' : 'text-lg'}`}>{exp.role}</h4>
                  <p className="text-zinc-500 text-xs mb-4 font-medium">{exp.company}</p>
                </div>
                <p className="text-zinc-600 text-[11px] leading-relaxed line-clamp-3">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- SKILLS SECTION --- */}
        <section className="mb-40 bg-zinc-900/20 border border-white/5 p-16 rounded-[4rem] relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 p-12 opacity-5 text-white">
            <Sparkles size={160} />
          </div>
          <p className="text-blue-500 font-mono text-xs mb-6 tracking-[0.5em] uppercase">03. Expertise</p>
          <h3 className="text-6xl font-black mb-16 uppercase italic tracking-tighter leading-none">Technical<br />Stacks</h3>
          <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto">
            {skills.map((skill, i) => (
              <span key={i} className="px-8 py-4 bg-zinc-900/50 border border-white/5 rounded-2xl text-xs font-bold hover:border-blue-500/50 hover:bg-blue-500/5 transition-all cursor-default uppercase tracking-widest">
                {skill}
              </span>
            ))}
          </div>
        </section>

      </main>

      <footer className="py-20 border-t border-zinc-900 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
        <p className="text-zinc-800 font-mono text-[15px]">© 2025 — RAYVANO PUTRA PRATAMA</p>
      </footer>

      <style jsx global>{`
  .stroke-text {
    /* Membuat teks transparan dengan garis tepi putih tipis */
    -webkit-text-stroke: 1px rgba(255, 255, 255, 0.2);
    color: transparent;
  }
  
  @media (min-width: 768px) {
    .stroke-text {
      -webkit-text-stroke: 2px rgba(255, 255, 255, 0.15);
    }
  }

  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`}</style>
    </div>
  );
}