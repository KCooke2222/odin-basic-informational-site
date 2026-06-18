const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const server = http.createServer((req, res) => {
  let filePath;

  if (req.url === "/") {
    filePath = "index.html";
  } else if (req.url === "/about") {
    filePath = "about.html";
  } else if (req.url === "/contact") {
    filePath = "contact.html";
  } else {
    filePath = "404.html";
    res.statusCode = 404;
  }

  fs.readFile(path.join(__dirname, filePath), (err, data) => {
    if (err) {
      res.statusCode = 500;
      res.end("Server error");
      return;
    }

    res.setHeader("Content-Type", "text/html");
    res.end(data);
  });
});

server.listen(8080);
