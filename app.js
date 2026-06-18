const express = require("express");
const path = require("path");
const app = express();

function sendPage(fileName) {
  return (req, res) => {
    res.sendFile(path.join(__dirname, fileName));
  };
}

app.get("/", sendPage("index.html"));
app.get("/about", sendPage("about.html"));
app.get("/contact", sendPage("contact.html"));

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "404.html"));
});

const PORT = 3000;
app.listen(PORT, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});
