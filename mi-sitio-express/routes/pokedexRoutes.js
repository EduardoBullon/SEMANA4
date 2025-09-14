const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/pokedexController");


router.get("/", ctrl.list);
router.post("/", ctrl.save);


module.exports = router;