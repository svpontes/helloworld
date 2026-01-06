const express = require("express");
const app = express();
const path = require("path");

// Serve arquivos estáticos da pasta "public"
app.use(express.static(path.join(__dirname, "public")));

// Define EJS como template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Rota principal
app.get("/", (req, res) => {
  res.render("index", {
    message: "Hello World!"
  });
});

// Inicia servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
