# Obaro Omadhebor — Portfolio

Next.js (Pages Router, plain `.js` files, no Vite) + React. No database — the
"Start a Project" form composes an email for you; there's nothing to host or
configure.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
components/       All UI pieces (Navbar, Hero, About, Work, Footer, the
                   Start a Project modal, etc.)
lib/projects.js    Every project on the Work section + its detail page.
                   Delete an object from the array to remove a project
                   everywhere — nothing else needs to change.
lib/formOptions.js Services / timelines / budgets shown in the "Start a
                   Project" wizard.
pages/index.js     The one-page homepage (Hero, About, Work, Footer).
pages/work/[slug].js  Auto-generated detail page for each project in
                   lib/projects.js.
pages/privacy.js, pages/terms.js  Styled legal pages.
public/images/     Placeholder images (generated gradients) — swap these
                   for your real photos/screenshots using the same
                   filenames, or update the paths in lib/projects.js.
```

## Adding / removing projects

Open `lib/projects.js`. Each entry looks like:

```js
{
  slug: "aurora-fintech",       // used in the URL: /work/aurora-fintech
  title: "Aurora Fintech",
  category: "Brand & Identity",
  year: "2026",
  summary: "...",
  tags: ["Branding", "Next.js"],
  images: [
    { src: "/images/work/aurora-fintech/01.jpg", alt: "..." },
    ...
  ],
}
```

- To **remove** a project: delete its whole object.
- To **add** one: copy an existing object, change the values, and drop your
  images into `public/images/work/<slug>/`.
- The homepage preview uses the first two images (slanted left/right); the
  project page shows all of them in a grid.

## Deploying to cPanel (Node.js app)

This is the most common source of the build errors you mentioned:

1. **Don't upload `node_modules` or `.next`.** Upload the source files only,
   then run `npm install` and `npm run build` *on the server* (cPanel's
   "Setup Node.js App" screen has an "Run NPM Install" button, and a terminal
   for `npm run build`). Building locally on one machine and copying `.next`
   to a server with a different OS/architecture is the #1 cause of cryptic
   crashes — native binaries (like the image optimizer) don't transfer.
2. **Image optimization is already turned off** in `next.config.js`
   (`images.unoptimized: true`). cPanel Node hosting frequently can't run
   Next's built-in image optimizer (it depends on the `sharp` package, which
   needs a native binary matching the server's exact OS), and that mismatch
   is a very common cause of failed builds/500s. Leave this setting as is
   unless you've confirmed `sharp` installs cleanly on your host.
3. Set the Node.js version in cPanel to **18.x or 20.x** (matches what this
   was built and tested with).
4. Startup file: point cPanel's app to run `npm start` (which runs
   `next start`), after `npm run build` has completed once.
5. If cPanel still fails on install, check for a `webpack`/`turbo` version
   mismatch by deleting `package-lock.json` and re-running `npm install`
   directly on the server — mixing a lockfile generated on your machine with
   a different Node version on the server is the other common culprit.

## Editing content

- **Contact details / socials**: `components/Footer.js`
- **Hero slide copy**: `components/Hero.js` (the `SLIDES` array at the top)
- **About section copy**: `components/About.js` (the `POINTS` array)
- **Colors / fonts**: CSS variables at the top of `styles/globals.css`
