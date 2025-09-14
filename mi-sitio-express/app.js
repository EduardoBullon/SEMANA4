const express = require("express");
const path = require("path");
const app = express();


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use(express.static(path.join(__dirname, "public")));


app.use(express.urlencoded({ extended: true }));


const mainRoutes = require("./routes/mainRoutes");
const pokedexRoutes = require("./routes/pokedexRoutes");


app.use("/", mainRoutes);
app.use("/pokedex", pokedexRoutes);


app.use((req, res) => {
res.status(404).render("notFound", { url: req.originalUrl });
});



const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));