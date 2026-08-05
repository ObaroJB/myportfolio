// This file is ONLY used by cPanel's "Setup Node.js App" (Passenger).
// It is not used by `npm run dev` locally — that still works exactly
// as before. Set this as the "Application startup file" in cPanel.

const { createServer } = require("http");
const next = require("next");

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => {
    handle(req, res);
  }).listen(process.env.PORT || 3000, (err) => {
    if (err) throw err;
    console.log("> Ready on port", process.env.PORT || 3000);
  });
});