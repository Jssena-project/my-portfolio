"use client"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"
import GlareHover from "@/components/GlareHover"

type Shot = { src: string; caption: string }
type ProjectItem = {
  index: number
  imagePath: string
  title: string
  shortDescription: string
  createdAt: string
  summary: string
  principle: string
  steps: { title: string; desc: string }[]
  features: string[]
  engineering: { title: string; desc: string }[]
  screenshots: Shot[]
  tech: string[]
  githubUrl: string
  liveDemoUrl: string
  isPrivateRepo: boolean
}

function Cover({ project }: { project: ProjectItem }) {
  if (project.imagePath) {
    return <Image src={project.imagePath} alt={project.title} fill className="object-cover transition-all duration-700 group-hover:scale-105" />
  }
  return (
    <div className="absolute inset-0 grid place-items-center text-center px-6">
      <div>
        <p className="text-3xl md:text-4xl font-black tracking-tighter text-text-primary">{project.title.toUpperCase()}</p>
        <p className="mt-2 text-xs font-bold tracking-widest text-text-secondary uppercase">Cek fakta video YouTube</p>
      </div>
    </div>
  )
}

function ProjectCard({ project, onOpen }: { project: ProjectItem; onOpen: (i: number) => void }) {
  return (
    <GlareHover className="group flex flex-col h-full bg-background border border-text-secondary/20 hover:border-text-primary/50 rounded-xl overflow-hidden transition-all duration-500 shadow-sm hover:shadow-2xl">
      <div className="relative overflow-hidden aspect-[16/10] bg-text-secondary/5 border-b border-text-secondary/10">
        <Cover project={project} />

        {/* Tech Stack Overlay */}
        <div className="absolute top-4 right-4 flex flex-wrap gap-2 justify-end z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-[-10px] group-hover:translate-y-0">
          {project.tech.slice(0, 3).map((tech, i) => (
            <span key={i} className="text-[10px] font-bold bg-background/90 text-text-primary px-2 py-1 rounded backdrop-blur-md border border-text-secondary/20 uppercase tracking-widest shadow-sm">
              {tech}
            </span>
          ))}
          {project.tech.length > 3 && <span className="text-[10px] font-bold bg-background/90 text-text-primary px-2 py-1 rounded backdrop-blur-md border border-text-secondary/20 uppercase tracking-widest shadow-sm">+{project.tech.length - 3}</span>}
        </div>
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-grow relative">
        {/* Numbering */}
        <div className="absolute top-0 right-6 -translate-y-1/2 bg-background border border-text-secondary/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-text-secondary shadow-sm">{String(project.index + 1).padStart(2, "0")}</div>

        <div className="flex justify-between items-start mb-4">
          <h4 className="text-2xl font-black text-text-primary tracking-tight leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-text-primary group-hover:to-text-secondary transition-all duration-500">{project.title}</h4>
        </div>

        <p className="text-sm text-text-secondary font-medium leading-relaxed mb-8 flex-grow line-clamp-3">{project.shortDescription}</p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-text-secondary/10">
          <button className="text-xs font-bold tracking-[0.2em] uppercase text-text-primary flex items-center gap-3 group/btn" onClick={() => onOpen(project.index)}>
            View Details
            <span className="w-8 h-[2px] bg-text-primary group-hover/btn:w-12 transition-all duration-300"></span>
          </button>

          {project.liveDemoUrl && (
            <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="p-2 border border-text-secondary/20 rounded-full text-text-secondary hover:text-background hover:bg-text-primary hover:border-text-primary transition-all duration-300">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </GlareHover>
  )
}

function ShotCarousel({ shots, title }: { shots: Shot[]; title: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const go = (dir: number) => {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" })
  }
  const btn = "absolute top-[40%] -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-background/90 border border-text-secondary/30 text-text-primary grid place-items-center shadow-lg hover:bg-text-primary hover:text-background transition-colors"
  return (
    <div className="relative mb-10" onContextMenu={(e) => e.preventDefault()}>
      <div ref={ref} className="flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {shots.map((s) => (
          <figure key={s.src} className="snap-center shrink-0 w-full">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-text-secondary/20 bg-text-secondary/5">
              <Image src={s.src} alt={`${title}, ${s.caption}`} fill sizes="(max-width: 768px) 90vw, 700px" draggable={false} className="object-cover object-top pointer-events-none" />
            </div>
            <figcaption className="mt-3 text-xs font-bold tracking-widest text-text-secondary uppercase">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
      {shots.length > 1 && (
        <>
          <button type="button" aria-label="Previous" onClick={() => go(-1)} className={`${btn} left-2`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button type="button" aria-label="Next" onClick={() => go(1)} className={`${btn} right-2`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </>
      )}
    </div>
  )
}

export default function Project() {
  const [isOpen, setIsOpen] = useState<number | null>(null)

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen !== null) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const activeProject = projectList.find((p) => p.index === isOpen)
  const loop = projectList.length >= 3

  return (
    <>
      <section id="projects" className="w-full max-w-7xl mx-auto py-16 md:py-32 cursor-default bg-background relative border-t border-text-secondary/10">
        <FadeDown>
          <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 md:mb-24 w-full text-left">
            <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">Selected Works</h3>
          </div>
        </FadeDown>

        {/* Desktop View: Grid */}
        <div className="hidden lg:grid max-w-7xl mx-auto grid-cols-3 gap-8 px-6 md:px-12">
          {projectList.map((project) => (
            <FadeUp key={`desktop-${project.index}`}>
              <ProjectCard project={project} onOpen={setIsOpen} />
            </FadeUp>
          ))}
        </div>

        {/* Mobile & Tablet View: infinite slider when 3+ projects, otherwise a simple row */}
        <div className="lg:hidden w-full overflow-hidden relative py-4">
          <div className={loop ? "flex w-max animate-infinite-scroll hover:[animation-play-state:paused]" : "flex"}>
            {(loop ? [0, 1] : [0]).map((copy) => (
              <div key={copy} className="flex gap-6 px-3">
                {projectList.map((project) => (
                  <div key={`mobile${copy}-${project.index}`} className="w-[85vw] sm:w-[400px] flex-shrink-0">
                    <ProjectCard project={project} onOpen={setIsOpen} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <FadeUp>
          <div className="mt-16 flex justify-center w-full px-6">
            <a href="https://github.com/Jssena-project" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-background border border-text-secondary/20 text-text-primary hover:border-text-primary hover:bg-text-primary hover:text-background rounded-xl font-bold tracking-widest text-sm uppercase transition-all duration-300 ease-out group hover:-translate-y-1.5 hover:scale-[1.02] shadow-sm hover:shadow-xl">
              <span>View More Project</span>
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </FadeUp>

        <AnimatePresence>
          {isOpen !== null && activeProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
              {/* Backdrop */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="absolute inset-0 bg-background/90 backdrop-blur-md" onClick={() => setIsOpen(null)} />

              {/* Modal Container */}
              <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="bg-background border border-text-secondary/20 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative z-10">
                {/* Modal Header */}
                <div className="flex justify-between items-center p-6 border-b border-text-secondary/10">
                  <h4 className="text-2xl font-black text-text-primary tracking-tight">{activeProject.title}</h4>
                  <button className="text-text-secondary hover:text-text-primary transition-colors p-2 bg-text-secondary/5 rounded-full" onClick={() => setIsOpen(null)}>
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 md:p-8 overflow-y-auto flex-grow custom-scrollbar">
                  {activeProject.screenshots.length > 0 && <ShotCarousel shots={activeProject.screenshots} title={activeProject.title} />}

                  <p className="text-base text-text-secondary font-medium leading-relaxed mb-10">{activeProject.summary}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10 pb-8 border-b border-text-secondary/10">
                    <div>
                      <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-3">Created</span>
                      <span className="text-sm font-bold bg-thirdary text-text-primary px-3 py-1.5 rounded-lg border border-text-secondary/10">{activeProject.createdAt}</span>
                    </div>
                    <div>
                      <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-3">Technologies</span>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.tech.map((tech, i) => (
                          <span key={i} className="text-xs font-bold bg-thirdary text-text-primary px-3 py-1.5 rounded-lg border border-text-secondary/10 uppercase tracking-wider">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mb-10">
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-5">Key Features</span>
                    <ul className="space-y-3">
                      {activeProject.features.map((feature, i) => (
                        <li key={i} className="flex items-start bg-thirdary/50 p-4 rounded-xl border border-text-secondary/5">
                          <span className="text-text-primary mr-3 font-black">&rarr;</span>
                          <span className="text-sm font-bold text-text-primary leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-10">
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-5">Cara Kerja</span>
                    <ol className="space-y-5">
                      {activeProject.steps.map((s, i) => (
                        <li key={s.title} className="flex gap-4">
                          <span className="text-sm font-black text-text-primary tabular-nums pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                          <div>
                            <p className="font-bold text-text-primary">{s.title}</p>
                            <p className="text-sm text-text-secondary font-medium leading-relaxed mt-1">{s.desc}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mb-10">
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-5">Keputusan Teknis</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeProject.engineering.map((e) => (
                        <div key={e.title} className="p-4 rounded-xl border border-text-secondary/20">
                          <p className="font-bold text-text-primary text-sm">{e.title}</p>
                          <p className="text-sm text-text-secondary font-medium leading-relaxed mt-2">{e.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold tracking-widest text-text-secondary uppercase block mb-3">Prinsip</span>
                    <p className="text-sm text-text-secondary font-medium leading-relaxed">{activeProject.principle}</p>
                  </div>
                </div>

                {/* Modal Footer */}
                {(activeProject.liveDemoUrl || activeProject.githubUrl || activeProject.isPrivateRepo) && (
                  <div className="p-6 border-t border-text-secondary/10 flex flex-col sm:flex-row gap-4 bg-background">
                    {activeProject.liveDemoUrl && (
                      <a href={activeProject.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="flex-1 text-center font-bold text-sm tracking-widest uppercase bg-text-primary text-background py-4 rounded-xl hover:-translate-y-1 transition-transform duration-300">
                        Live Demo
                      </a>
                    )}
                    {activeProject.isPrivateRepo ? (
                      <button disabled className="flex-1 flex justify-center items-center gap-2 text-center font-bold text-sm tracking-widest uppercase border-2 border-text-secondary/20 text-text-secondary opacity-50 cursor-not-allowed py-4 rounded-xl">
                        Source Code
                      </button>
                    ) : (
                      activeProject.githubUrl && (
                        <a href={activeProject.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex justify-center items-center gap-2 text-center font-bold text-sm tracking-widest uppercase border-2 border-text-secondary/20 text-text-primary hover:border-text-primary hover:-translate-y-1 transition-all duration-300 py-4 rounded-xl">
                          Source Code
                        </a>
                      )
                    )}
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </section>
    </>
  )
}

// Tambah proyek baru di sini. Screenshot: taruh file di public/images/factscope/ lalu isi `screenshots`.
// Contoh: { src: "/images/factscope/1-home.png", caption: "Halaman utama" }
// imagePath = gambar sampul kartu (kosongkan untuk memakai sampul teks).
const projectList: ProjectItem[] = [
  {
    index: 0,
    imagePath: "/images/factscope/1-home.jpg",
    title: "FactScope",
    shortDescription: "Aplikasi web dan ekstensi browser yang memeriksa pernyataan berisi fakta di video YouTube dan mencocokkannya dengan sumber yang bisa dibuka sendiri.",
    createdAt: "2026",
    summary: "Video YouTube penuh pernyataan berisi angka, data, dan kejadian yang sulit dicek sambil menonton. FactScope mengubahnya menjadi satu langkah: tempel tautan, lalu baca hasil pemeriksaannya, atau pakai ekstensi untuk memeriksa langsung di halaman YouTube.",
    principle: "FactScope tidak memberi vonis benar atau salah. Ia menunjukkan apa kata sumber yang ditemukan dan menandai apakah penilaiannya berasal dari AI atau hanya daftar sumber terkait, sehingga pengguna yang menilai.",
    screenshots: [
      { src: "/images/factscope/1-home.jpg", caption: "Halaman utama dan tiga label hasil" },
      { src: "/images/factscope/2-input.jpg", caption: "Tempel tautan video lalu periksa" },
      { src: "/images/factscope/3-how-it-works.jpg", caption: "Alur dari tautan ke hasil pemeriksaan" },
      { src: "/images/factscope/4-extension.jpg", caption: "Pemasangan ekstensi browser" },
      { src: "/images/factscope/extension-popup.jpg", caption: "Panel ekstensi di halaman YouTube" },
      { src: "/images/factscope/5-feedback.jpg", caption: "Form laporan bug dan saran" },
    ],
    steps: [
      { title: "Ambil transkrip", desc: "Pengguna menempel tautan video, atau ekstensi mengambil transkrip langsung dari halaman YouTube." },
      { title: "Pilih klaim", desc: "Aturan sederhana tanpa AI memilih kalimat berisi angka, persen, tahun, lembaga, atau kata seperti penelitian dan menurut, lalu membuang opini, sapaan, dan promosi." },
      { title: "Pahami dan cari bukti", desc: "AI membaca kalimat bersama konteks dan judul video, lalu bukti dicari di web. Sumber resmi, media besar, dan situs cek fakta diberi peringkat lebih tinggi." },
      { title: "Nilai dari bukti", desc: "AI menilai klaim hanya dari cuplikan bukti: sesuai, berbeda, atau belum bisa dipastikan, lengkap dengan tautan sumber." },
    ],
    features: [
      "Menyaring pernyataan berisi fakta dari transkrip video",
      "Tiga label hasil dengan tautan sumber di setiap pernyataan",
      "Ekstensi browser: periksa langsung di halaman YouTube, termasuk bagian tertentu seperti 5 menit ke depan",
      "Tanpa akun, riwayat pemeriksaan hanya tersimpan di perangkat pengguna",
      "Bisa memeriksa teks yang ditempel, untuk video tanpa subtitle",
      "Bisa dipakai di HP dan laptop, serta dipasang sebagai aplikasi (PWA)",
    ],
    engineering: [
      { title: "Hemat kuota", desc: "Pemilihan klaim memakai aturan, jadi AI hanya dipakai untuk memahami dan menilai, dengan sekitar 1 sampai 2 ribu token per klaim." },
      { title: "Tidak menebak", desc: "Tanpa AI aktif, semua klaim ditandai belum bisa dipastikan beserta sumber terkait, karena kecocokan kata saja bisa menyesatkan." },
      { title: "Tahan batas kuota", desc: "Beberapa penyedia LLM gratis dirotasi otomatis saat satu penyedia kena batas (429), dan pencarian punya jalur cadangan tanpa key." },
      { title: "Cache dan peringkat sumber", desc: "Satu video cukup dianalisis sekali untuk semua pengguna, dan sumber diperingkat berdasarkan tingkat kepercayaannya." },
      { title: "Teruji otomatis", desc: "Rangkaian tes berjalan offline, tanpa internet dan tanpa key, untuk memastikan logika pemilihan klaim, pencarian, dan penilaian." },
    ],
    tech: ["JavaScript", "Node.js", "Vercel Serverless", "Chrome Extension (MV3)", "LLM API", "Web Search API", "PWA"],
    githubUrl: "",
    liveDemoUrl: "",
    isPrivateRepo: false,
  },
]
