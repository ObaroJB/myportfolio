// ---------------------------------------------------------------------------
// All portfolio projects live here. To remove a project, delete its whole
// object below. Nothing else in the app needs to change.
//
// Fields:
//   type          "website" (wide, laptop-shaped preview) or "mobile"
//                 (tall, phone-shaped preview).
//   cover         { src, alt, video? } — used on the homepage preview card.
//                 Add `video: "/videos/your-clip.mp4"` to autoplay a short
//                 looping clip there instead of the still image. No video?
//                 Just leave that key out — it falls back to `src`.
//   liveUrl       optional — shows a "Visit live site" button in the case
//                 study. Leave it out (or empty string) to hide the button.
//   overlayTags   optional short pills drawn on top of the cover media in
//                 the case study (e.g. real call-to-actions from the live
//                 site). Leave the array empty to skip them.
//   gallery       extra images/videos shown in the case-study grid. Same
//                 { src, alt, video? } shape as cover.
// ---------------------------------------------------------------------------

const projects = [
  {
    slug: "aurora-fintech",
    title: "DTC Entertainment",
    category: "Brand & Identity",
    year: "2026",
    type: "website",
    summary:
      "A full identity and web system for a digital banking startup — logo, type system, and a marketing site built for conversion.",
    tags: ["Branding", "Next.js", "Design System"],
    liveUrl: "www.dtcentertainment.live",
    cover: {
      src: "/images/work/aurora-fintech/01.jpg",
      alt: "Aurora Fintech site preview",
      video: "/videos/dtchervid.mp4",
    },
    gallery: [
      { src: "/images/Screenshot 2026-08-05 003122.png", alt: "" },
      {
        src: "/images/Screenshot 2026-08-05 003406.png",
        video: "/videos/dtctickvid.mp4",
      },
      { src: "/images/Screenshot 2026-08-05 003406.png", alt: "" },
    ],
  },
  {
    slug: "xcro-mobile",
    title: "BirthdaySite",
    category: "For Obi Cubana 2026",
    tags: ["Birthday Wishes", "React Native", ""],
    liveUrl: "https://happybirthdaydad-alpha.vercel.app/",
    cover: {
      src: "/images/Screenshot 2026-08-05 002449.png",
      alt: "",
    
    },
    gallery: [{ src: "/images/Screenshot 2026-08-05 002507.png", alt: "" }],
  },

   {
    slug: "kite-market",
    title: "Sophies Treats",
    category: "Pastries",
    year: "2024",
    type: "website",
    summary:
      "An e-commerce platform rebuilt for scale — from checkout performance to a component library the client's team could own.",
    tags: ["E-commerce", "Performance", "Systems"],
    liveUrl: "",
    cover: { src: "/images/Screenshot 2026-08-04 220020.png", alt: "Kite Market storefront preview" },
    overlayTags: ["Shop Now"],
    gallery: [
      { src: "/images/Screenshot 2026-08-04 220041.png", alt: "Kite Market checkout" },
      { src: "/images/Screenshot 2026-08-04 220359.png", alt: "Kite Market component library" },
    ],
  },
 
  {
    slug: "solace-studio",
    title: "Ayjay Bobo Official Site ",
    category: "Music & Visuals",
    year: "2025",
    type: "website",
    summary:
      "A cinematic reel and site for an independent motion studio, built around scroll-triggered storytelling.",
    tags: ["Motion", "WebGL", "Art Direction"],
    liveUrl: "",
    cover: {
      src: "/images/work/solace-studio/01.jpg",
      alt: "Solace Studio site preview",
      video: "/videos/AJherovid.mp4",
    },
    overlayTags: ["Watch Reel"],
    gallery: [
      {
        src: "/images/Screenshot 2026-08-04 074655.png",
        alt: "Solace Studio hero",
        image: "",
      },
      { src: "/images/Screenshot 2026-08-04 074934.png ", alt: "Solace Studio type exploration" },
    ],
  },

  {
    slug: "pizzae-hq",
    title: "Pizza HQ",
    category: "Food & Drinks",
    year: "2025",
    type: "website",
    summary:
      "A cinematic reel and site for an independent motion studio, built around scroll-triggered storytelling.",
    liveUrl: "",
    cover: {
      src: "/images/work/solace-studio/01.jpg",
      alt: "Solace Studio site preview",
      video: "/videos/pizzahqhervid.mp4",
    },
    gallery: [
      {
        src: "/images/Screenshot 2026-08-04 221444.png",
        alt: "Solace Studio hero",
        image: "",
      },
      { src: "/images/Screenshot 2026-08-04 221507.png", alt: "Solace Studio type exploration" },
    ],
  },

 
];

export default projects;