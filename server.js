import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";

const host = "127.0.0.1";
const port = 4173;
const site = `http://${host}:${port}/`;
const files = new Map([
  ["/index.html", "text/html"],
  ["/styles.css", "text/css"],
  ["/main.js", "text/javascript"],
  ["/demo.js", "text/javascript"],
]);

export function createApp() {
  return createServer(async (req, res) => {
    const localPort = req.socket.localPort;
    if (req.headers.host === `localhost:${localPort}`) {
      // Pertahankan satu alamat agar data localStorage tetap sama.
      const path = req.url.startsWith("/") ? req.url : "/";
      return res.writeHead(307, { Location: `http://${host}:${localPort}${path}` }).end();
    }
    if (req.headers.host !== `${host}:${localPort}`) {
      return res.writeHead(403).end();
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      return res.writeHead(405, { Allow: "GET, HEAD" }).end();
    }
    const path = req.url.split("?")[0];
    if (path === "/favicon.ico") return res.writeHead(204).end();
    const file = path === "/" ? "/index.html" : path;
    if (!files.has(file)) return res.writeHead(404).end("Berkas tidak ditemukan.");

    try {
      const body = await readFile(new URL("./app" + file, import.meta.url));
      res.writeHead(200, {
        "Content-Type": files.get(file) + "; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy":
          "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'",
        "X-RME-Selayar": "local",
      });
      res.end(body);
    } catch (error) {
      console.error(error.message);
      res.writeHead(500).end("Gagal membaca berkas aplikasi.");
    }
  });
}

function openApp() {
  console.log(`RME Selayar siap di ${site}`);
  if (process.argv.includes("--open")) {
    const browser = spawn("cmd.exe", ["/d", "/c", "start", "", site], { stdio: "inherit" });
    browser.on("error", () => console.error(`Silakan buka ${site} di browser.`));
    browser.on("exit", (code) => {
      if (code) console.error(`Silakan buka ${site} di browser.`);
    });
  }
}

if (import.meta.main) {
  const server = createApp();
  server.on("error", async (error) => {
    if (error.code === "EADDRINUSE") {
      const response = await fetch(site, {
        method: "HEAD",
        redirect: "manual",
        signal: AbortSignal.timeout(2000),
      }).catch(() => null);
      if (response?.headers.get("x-rme-selayar") === "local") {
        console.log("Server sudah berjalan.");
        return openApp();
      }
    }
    console.error("Server gagal dijalankan.", error.message);
    process.exitCode = 1;
  });
  server.listen(port, host, () => {
    openApp();
    console.log("Biarkan jendela ini terbuka. Tekan Ctrl+C untuk menghentikan server.");
  });
}
