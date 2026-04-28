const express = require("express");
const router = express.Router();
const mensagemController = require("../controller/mensagemController");

router.post("/enviar", mensagemController.enviarMensagem);
router.get("/listar/:id", mensagemController.listarMensagensDoUsuario);

module.exports = router;
