const fs = require("node:fs");
const path = require("node:path");

const LOG_PATH = path.join(__dirname, "../../logs/access.log");

fs.mkdirSync(path.dirname(LOG_PATH), { recursive: true });

function loggerMiddleware(req, res, next) {
  res.on("finish", () => {
    const timestamp = new Date().toISOString();

    const log = `[${timestamp}] ${req.method} ${req.originalUrl} - ${res.statusCode}`;

    console.log(log);

    fs.appendFile(LOG_PATH, log + "\n", "utf8", (error) => {
      if (error) {
        console.error("Log yazma hatası:", error.message);
      }
    });
  });

  next();
}

module.exports = loggerMiddleware;