"use client"
import { useRef, useState } from "react"
import Protected from "@/components/Protected"
import CertLightbox from "@/components/CertLightbox"
import { motion, useScroll, useSpring } from "framer-motion"
import FadeDown from "@/components/animations/FadeDown"

interface ExperienceItem {
  id: number
  company: string
  role: string
  date: string
  description: string | string[]
  skills: string[]
  certificate?: string
}

const experiences: ExperienceItem[] = [
  { id: 1, company: "15th English Parade", role: "Staff Operation", date: "Apr 2025 - May 2025", description: [
      "Supported the execution of a national-level English competition.",
      "Managed the operational and logistical needs of the event.",
      "Served as the Zoom administrator, setting up and managing the Zoom sessions so the online program ran smoothly.",
      "Coordinated with cross-division committees throughout preparation and execution.",
    ], skills: ["Zoom", "Operations", "Event Support"], certificate: "/images/certs/english-parade.jpg" },
  { id: 2, company: "Lingkarpreneur", role: "Staff Creative", date: "Committee", description: "Handled creative and content needs for entrepreneurship activities.", skills: ["Creative", "Content"] },
  { id: 3, company: "Rakamin", role: "Intern", date: "Internship", description: "Worked through a hands-on, case-based internship program using real business data.", skills: ["Data", "Case Study"] },
  { id: 4, company: "Digital Skola", role: "Data Entry Bootcamp", date: "Bootcamp", description: "Practiced fast, accurate data entry and data handling workflows.", skills: ["Data Entry", "Excel"] },
  { id: 5, company: "RevoU", role: "Data Analyst Course", date: "Ongoing", description: "Currently learning the fundamentals of analyzing data to support business decisions.", skills: ["Data Analysis", "Business"] },
]

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [cert, setCert] = useState<{ src: string; title: string } | null>(null)

  // Track scroll position of the entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  })

  // Add a slight spring physics to the line growth for smoothness
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <section id="experience" className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-text-secondary/10" ref={containerRef}>
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Career Path</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">Work Experience</h3>
        </div>
      </FadeDown>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative group/list flex flex-col">
        {experiences.map((exp, index) => {
          return (
            <motion.div key={exp.id} initial={{ opacity: 0, y: 40, filter: "blur(5px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: index * 0.1 }} className="group/item relative grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 p-6 md:p-8 -mx-6 md:-mx-8 rounded-2xl transition-all duration-500 hover:!opacity-100 hover:!blur-none group-hover/list:opacity-40 group-hover/list:blur-[2px] hover:bg-text-secondary/5 hover:shadow-lg border border-transparent hover:border-text-secondary/10">
              
              {/* Left Column: Date */}
              <div className="md:col-span-1 pt-1 md:pt-2">
                <span className="text-xs font-bold tracking-widest text-text-secondary uppercase">{exp.date}</span>
              </div>

              {/* Right Column: Details */}
              <div className="md:col-span-3 flex flex-col">
                <h4 className="text-2xl font-bold text-text-primary tracking-tight mb-1 group-hover/item:text-text-primary transition-colors">{exp.role}</h4>
                <h5 className="text-sm font-bold text-text-secondary tracking-wide uppercase mb-6">{exp.company}</h5>

                {Array.isArray(exp.description) ? (
                  <ul className="list-disc pl-5 space-y-2 text-base text-text-secondary font-medium leading-relaxed mb-6 marker:text-text-secondary/60">
                    {exp.description.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-base text-text-secondary font-medium leading-relaxed mb-6">{exp.description}</p>
                )}

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span key={i} className="text-xs font-bold bg-background md:bg-thirdary text-text-primary px-3 py-1.5 rounded-lg border border-text-secondary/10 uppercase tracking-wider group-hover/item:bg-background transition-colors duration-300">
                      {skill}
                    </span>
                  ))}
                </div>

                {exp.certificate && (
                  <button type="button" onClick={() => setCert({ src: exp.certificate as string, title: `${exp.role}, ${exp.company}` })} className="mt-8 block w-full max-w-sm text-left cursor-zoom-in group/cert">
                    <p className="text-xs font-bold tracking-widest text-text-secondary uppercase mb-3">Certificate</p>
                    <Protected src={exp.certificate} alt={`Certificate, ${exp.company}`} width={1200} height={848} className="w-full h-auto rounded-xl border border-text-secondary/20 group-hover/cert:border-text-primary/40 transition-colors" />
                  </button>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
      {cert && <CertLightbox images={[cert.src]} title={cert.title} onClose={() => setCert(null)} />}
    </section>
  )
}
