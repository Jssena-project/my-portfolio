import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Hero from "./hero"
import About from "./about"
import Experience from "./experience"
import Archive from "./archive"
import TechStack from "./tech-stack"
import Project from "./project"
import Contact from "./contact"

export default function Home() {
  return (
    <>
      <header className="cursor-default sticky top-0 z-50">
        <Header />
      </header>
      <Hero />
      <About />
      <Experience />
      <Archive />
      <TechStack />
      <Project />
      <Contact />
      <Footer />
    </>
  )
}
