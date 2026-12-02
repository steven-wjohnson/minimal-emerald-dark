"use strict";

const http = require("node:http");
const { readFile } = require("node:fs/promises");

const PORT = Number(process.env.PORT) || 3000;
const routes = new Map();

/**
 * Registers a route handler.
 * @param {string} path
 * @param {(req: http.IncomingMessage) => Promise<string>} handler
 */
function route(path, handler) {
  routes.set(path, handler);
}

route("/", async () => readFile("./samples/index.html", "utf8"));
route("/health", async () => JSON.stringify({ ok: true, uptime: process.uptime() }));

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const handler = routes.get(req.url ?? "/");
    if (typeof handler !== "function") throw new HttpError(404, "Not found");
    const body = await handler(req);
    res.writeHead(200).end(body);
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 500;
    res.writeHead(status).end(`Error ${status}: ${err.message}\n`);
  } finally {
    console.log(`${req.method} ${req.url}`);
  }
});

server.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
