import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const contentTypes = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const server = http.createServer(async (request, response) => {
  try {
    const relative = new URL(request.url, "http://127.0.0.1").pathname.replace(/^\/+/, "");
    const file = path.resolve(root, relative || "index.html");
    if (!file.startsWith(root + path.sep)) throw new Error("outside root");
    const body = await fs.readFile(file);
    response.writeHead(200, { "content-type": contentTypes[path.extname(file)] || "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
try {
  for (const file of ["settings.html", "guided-tour.js", "guided-tour.css"]) {
    const response = await fetch(`http://127.0.0.1:${port}/${file}`);
    if (!response.ok || !(await response.text()).length) throw new Error(`${file}: HTTP ${response.status}`);
    console.log(`200 ${file}`);
  }
} finally {
  await new Promise((resolve) => server.close(resolve));
}
