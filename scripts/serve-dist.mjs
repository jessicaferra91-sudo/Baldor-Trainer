import { createReadStream, existsSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { createServer } from "node:http";

const root = resolve("dist");
const port = Number(process.env.PORT || 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const pathname = decodeURIComponent(url.pathname);
  const target = pathname === "/" ? "index.html" : pathname.slice(1);
  const file = join(root, target);
  const safeFile = file.startsWith(root) && existsSync(file) ? file : join(root, "index.html");

  response.setHeader("Content-Type", types[extname(safeFile)] || "application/octet-stream");
  createReadStream(safeFile).pipe(response);
}).listen(port, "127.0.0.1", () => {
  console.log(`Baldor Trainer listo en http://127.0.0.1:${port}`);
});
