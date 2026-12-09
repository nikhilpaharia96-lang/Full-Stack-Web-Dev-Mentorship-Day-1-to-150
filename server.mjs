import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4150;
const HOST = process.env.HOST || "127.0.0.1";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

// Sirf ye files bahar jaayengi. .git, server.mjs, package.json nahi.
function isPublic(rel) {
  return rel === "index.html" || rel === "styles.css" || rel.startsWith("src/");
}

const HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

export function createServer() {
  return http.createServer((req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD", ...HEADERS });
      return res.end();
    }

    let rel;
    try {
      rel = decodeURIComponent((req.url || "/").split("?")[0]);
    } catch {
      res.writeHead(400, HEADERS);
      return res.end("Bad request");
    }
    rel = rel === "/" ? "index.html" : rel.replace(/^\/+/, "");

    const filePath = path.resolve(ROOT, rel);
    const inside = filePath.startsWith(ROOT + path.sep);
    const normRel = path.relative(ROOT, filePath).replace(/\\/g, "/");
    // Kisi bhi segment mein "." ho (file ya .git jaisa folder), to sirf normalized public list se milega
    const hasExt = normRel.includes(".") || rel.includes(".");

    if (!inside || (hasExt && !isPublic(normRel))) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", ...HEADERS });
      return res.end("Not found");
    }

    // Extension wale missing files par asli 404, baaki par SPA fallback
    const target = hasExt ? filePath : path.join(ROOT, "index.html");
    fs.stat(target, (err, stats) => {
      if (err || !stats.isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", ...HEADERS });
        return res.end("Not found");
      }
      const type = MIME_TYPES[path.extname(target).toLowerCase()] || "application/octet-stream";
      res.writeHead(200, { "Content-Type": type, ...HEADERS });
      if (req.method === "HEAD") return res.end();
      fs.createReadStream(target).pipe(res);
    });
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  createServer().listen(PORT, HOST, () => {
    console.log(`DevQuest 150 running at http://${HOST}:${PORT}`);
  });
}
