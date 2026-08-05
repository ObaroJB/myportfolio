import Head from "next/head";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import StartProjectModal from "../components/StartProjectModal";
import LegalLayout from "../components/LegalLayout";

export default function Privacy() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Head>
        <title className="text-blue-100">Privacy Policy — Obaro Omadhebor</title>
      </Head>
      <Navbar onStartProject={() => setModalOpen(true)} />
      <LegalLayout eyebrow="Legal" title="Privacy Policy" updated="Last updated August 2026">
        <p>
          This policy explains what happens to the information you share when you fill in the "Start a
          Project" form, send an email, or message me on WhatsApp or Instagram.
        </p>

        <h3>What I collect</h3>
        <p>
          Just what you give me directly: your name, phone number, email address, company name, and any
          project details or notes you choose to share. This site doesn't run analytics trackers or
          advertising pixels, and there's no database behind the contact form. Submissions are sent
          straight to my email inbox.
        </p>

        <h3>How it's used</h3>
        <p>
          Solely to understand your project and get back to you. I don't sell, rent, or share your details
          with third parties, and I don't use them for marketing you didn't ask for.
        </p>

        <h3>How it's protected</h3>
        <p>
          Enquiries are sent over an encrypted connection. Only I have access to the inbox they land in. If
          we start working together, any additional files or credentials you share are handled with the
          same care.
        </p>

        <h3>Your choices</h3>
        <p>
          You can ask me to delete any information I hold about you at any time, sendan email to 
                    sobaroda91@gmail.com and I'll action it promptly.
        </p>
      </LegalLayout>
      <Footer onStartProject={() => setModalOpen(true)} />
      <StartProjectModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
