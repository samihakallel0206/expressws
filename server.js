//1require de express
const express = require("express");
//2require du dotenv
require("dotenv").config();
//3instance d'express
const app = express();
//configuration
app.set("view engine", "ejs");
//middleware pour le style css et les images qui sont static
app.use(express.static("public"));
//middleware personnalisé
function verif(req, res, next) {
  const temoin = true;
  if (temoin) {
    next();
  } else {
    res.render("erreur");
  }
}
//utiliser le middelware pour toutes les routes
app.use(verif);

const utilisateurs = [
  { nom: "Anis", age: 20 },
  { nom: "Lania", age: 20 },
  { nom: "Yasmine", age: 20 },
  { nom: "Walid", age: 20 },
];

// 6Routes
app.get("/test", (req, res) => {
  res.send("Ceci est un test de route ");
});

app.get("/", (req, res) => {
  console.log("home page '/'");
  res.send("on est à la page home");
});

app.get("/users", (req, res) => {
  res.render("users", { utilisateurs });
});

// --------------------------------------END-------------------------------
//4PORT
const PORT = process.env.PORT;
//5le serveur
app.listen(PORT, (err) => {
  err
    ? console.log(err)
    : console.log(`The server is running on: http://localhost:${PORT}`);
});
