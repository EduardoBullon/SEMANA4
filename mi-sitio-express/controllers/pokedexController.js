
const pokedex = [];

const list = (req, res) => {
  res.render("pokedex", { title: "Pokédex", pokedex });
};

const save = (req, res) => {
  const { nombre, tipo, region, altura, peso, descripcion, imagen } = req.body;
 
  const id = pokedex.length + 1;

  pokedex.push({
    id,
    nombre,
    tipo,
    region,
    altura,
    peso,
    descripcion,
    imagen
  });

  res.redirect("/pokedex");
};

module.exports = { list, save };
