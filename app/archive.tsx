"use client"
import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "motion/react"
import FadeDown from "@/components/animations/FadeDown"

type Key = "projects" | "certificates" | "awards"
type Item = { title: string; sub: string; date?: string; img?: string }

const data: Record<Key, Item[]> = {
  projects: [
    { title: "Stock Discord Bot", sub: "Discord Bot", img: "/images/stockbot.jpg" },
    { title: "AI Excel Assistant", sub: "AI, Excel", img: "/images/excelai.jpg" },
    { title: "Finance Notes Website", sub: "Web", img: "/images/finance.jpg" },
  ],
  certificates: [
    { title: "Bootcamp Data Analyst", sub: "Karirnex by PT Ebiz Karisma Internasional, Intermediate", date: "2, 4, 7 & 9 Sep 2026", img: "/images/certs/karirnex.jpg" },
    { title: "Excel Dashboard for Beginners", sub: "Simplilearn SkillUP", date: "6 Nov 2026", img: "/images/certs/excel-dashboard.jpg" },
    { title: "Staff of Operations Division", sub: "15th English Parade, AEC FIA Universitas Brawijaya", date: "25 May 2025", img: "/images/certs/english-parade.jpg" },
    { title: "Data Analyst Course", sub: "RevoU", date: "Ongoing" },
  ],
  awards: [{ title: "Finalist, Semar Entrepreneur 2026", sub: "Business Model Canvas Competition, BEM Universitas Sebelas Maret, 4th Place", date: "2026", img: "/images/certs/semar-finalis.jpg" }],
}
const labels: Record<Key, string> = { projects: "Projects", certificates: "Certificates", awards: "Awards" }

function Folder({ k, onExplore }: { k: Key; onExplore: (k: Key) => void }) {
  const items = data[k]
  const [hover, setHover] = useState(false)
  const [menu, setMenu] = useState(false)
  const open = hover || menu
  return (
    <div
      className="relative w-full max-w-[280px] aspect-4/3 mx-auto cursor-pointer select-none"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => setMenu((m) => !m)}
      onDoubleClick={() => {
        setMenu(false)
        onExplore(k)
      }}
    >
      <div className="absolute left-0 top-0 h-10 w-2/5 rounded-t-2xl bg-text-secondary/10 border border-b-0 border-text-secondary/20" />
      <div className="absolute inset-x-0 bottom-0 top-6 rounded-2xl rounded-tl-none bg-text-secondary/10 border border-text-secondary/20" />
      {items.slice(0, 3).map((it, i) => (
        <motion.div
          key={it.title}
          className="absolute left-[10%] right-[10%] top-8 bottom-10 rounded-lg overflow-hidden border border-text-secondary/20 bg-background shadow-lg"
          animate={{ y: open ? -48 - i * 8 : 0, rotate: open ? (i - 1) * 7 : 0, scale: open ? 1 : 0.96 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          {it.img ? (
            <Image src={it.img} alt={it.title} fill sizes="280px" className="object-cover" />
          ) : (
            <div className="w-full h-full grid place-items-center p-2 text-center text-[11px] font-bold text-text-primary bg-text-secondary/15">{it.title}</div>
          )}
        </motion.div>
      ))}
      <div className="absolute inset-x-0 bottom-0 top-14 rounded-2xl backdrop-blur-md bg-background/70 border border-text-secondary/25 p-5 flex items-end justify-between">
        <div>
          <p className="text-3xl font-black text-text-primary leading-none">{items.length}</p>
          <p className="text-sm font-bold text-text-secondary mt-1">{labels[k]}</p>
        </div>
        <span className="px-3 py-2 rounded-xl border border-text-secondary/20 text-text-secondary text-xs font-bold">•••</span>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute right-4 bottom-4 z-20 rounded-xl bg-background border border-text-secondary/20 shadow-xl p-1 text-sm font-semibold"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="block w-full text-left px-3 py-2 rounded-lg text-text-secondary hover:bg-text-secondary/10" onClick={() => setMenu(false)}>
              Close folder
            </button>
            <button
              className="block w-full text-left px-3 py-2 rounded-lg text-text-primary hover:bg-text-secondary/10"
              onClick={() => {
                setMenu(false)
                onExplore(k)
              }}
            >
              Explore All {labels[k]}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Archive() {
  const [tab, setTab] = useState<Exclude<Key, "projects">>("certificates")
  const [zoom, setZoom] = useState<Item | null>(null)

  const explore = (k: Key) => {
    if (k === "projects") {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
      return
    }
    setTab(k)
    document.getElementById("archive-list")?.scrollIntoView({ behavior: "smooth", block: "center" })
  }

  return (
    <section id="archive" className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-text-secondary/10 overflow-hidden">
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Archive</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">Certificates & Awards</h3>
          <p className="mt-4 text-text-secondary font-medium max-w-xl">Arahkan kursor ke folder untuk melihat isinya. Klik untuk membuka menu, atau klik dua kali untuk langsung melihat semuanya.</p>
        </div>
      </FadeDown>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 px-6 md:px-12 mb-20">
        {(Object.keys(data) as Key[]).map((k) => (
          <Folder key={k} k={k} onExplore={explore} />
        ))}
      </div>

      <div id="archive-list" className="px-6 md:px-12">
        <div className="inline-flex p-1 rounded-2xl border border-text-secondary/20 bg-text-secondary/5 mb-8">
          {(["certificates", "awards"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-colors ${tab === t ? "bg-text-primary text-background" : "text-text-secondary hover:text-text-primary"}`}
            >
              {labels[t]}
            </button>
          ))}
        </div>
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4">
          {data[tab].map((it) => (
            <button
              key={it.title}
              onClick={() => it.img && setZoom(it)}
              className={`snap-start shrink-0 w-[300px] md:w-[360px] text-left rounded-2xl border border-text-secondary/20 bg-background overflow-hidden hover:border-text-primary/40 transition-colors ${it.img ? "cursor-zoom-in" : "cursor-default"}`}
            >
              <div className="relative aspect-1414/1000 bg-text-secondary/10">
                {it.img ? (
                  <Image src={it.img} alt={it.title} fill sizes="360px" className="object-cover" />
                ) : (
                  <div className="absolute inset-0 grid place-items-center p-6 text-center text-xl font-black text-text-primary">{it.title}</div>
                )}
              </div>
              <div className="p-5">
                <h4 className="font-bold text-text-primary">{it.title}</h4>
                <p className="text-sm font-medium text-text-secondary mt-1">{it.sub}</p>
                {it.date && <p className="text-xs font-semibold text-text-secondary/80 mt-3">{it.date}</p>}
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {zoom && zoom.img && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/80 flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setZoom(null)}
          >
            <Image src={zoom.img} alt={zoom.title} width={1400} height={990} className="w-auto h-auto max-h-[85vh] max-w-full rounded-xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
