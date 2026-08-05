import Head from "next/head";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import StartProjectModal from "../components/StartProjectModal";
import LegalLayout from "../components/LegalLayout";

export default function Terms() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Head>
        <title>Terms of Service — Obaro Omadhebor</title>
      </Head>
      <Navbar onStartProject={() => setModalOpen(true)} />
      <LegalLayout eyebrow="Legal" title="Terms of Service" updated="Last updated August 2026">
        <p>
          These terms cover how this site and my project process work. By submitting a project brief or
          hiring me for work, you're agreeing to the points below.
        </p>

        <h3>Site content</h3>
        <p>
          Everything on this site, the design, the code, the project write-ups, and the logo mark — belongs
          to me, Obaro Omadhebor, unless it's client work shown with permission. Please don't copy or reuse
          it without asking first.
        </p>

        <h3>Project ownership</h3>
        <p>
          Once a project is delivered and paid for in full, you get full rights to the final files and
          source code produced for that project. Reusable internal tools and boilerplate I bring from
          project to project remain mine.
        </p>

        <h3>Working together</h3>
        <p>
          Timelines, pricing, and scope are agreed before work starts, based on the brief you submit through
          the "Start a Project" form or by email. Significant changes to scope may affect timeline or cost.
          I'll always flag that before proceeding.
        </p>

        <h3>No guarantees beyond the agreed scope</h3>
        <p>
          I build with performance, security, and search visibility in mind as standard practice, but I
          can't guarantee specific search rankings or business outcomes, since those depend on factors
          outside the code itself.
        </p>

        <h3>Questions</h3>
        <p>Reach out any time at sobaroda91@gmail.com if anything here needs clarifying.</p>
      </LegalLayout>
      <Footer onStartProject={() => setModalOpen(true)} />
      <StartProjectModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
