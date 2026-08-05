import Head from "next/head";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Work from "../components/Work";
import Footer from "../components/Footer";
import StartProjectModal from "../components/StartProjectModal";
import CaseStudyModal from "../components/CaseStudyModal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Head>
        <title>Obaro Omadhebor — Web Developer</title>
        <meta
          name="description"
          content="Obaro Omadhebor is a web developer building fast, secure, and search-friendly digital products."
        />
      </Head>

      <Navbar onStartProject={() => setModalOpen(true)} />
      <main>
        <Hero onStartProject={() => setModalOpen(true)} />
        <About />
        <Work onOpenProject={setActiveProject} />
      </main>
      <Footer onStartProject={() => setModalOpen(true)} />

      <StartProjectModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
