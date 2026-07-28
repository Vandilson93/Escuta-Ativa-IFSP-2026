const express = require('express');
const router = express.Router();
const loginControllers = require('../controller/alunoController');

router.post('/login', loginControllers.login);       // POST /api/aluno/login
router.post('/criar', loginControllers.createLogin); // POST /api/aluno/criar
router.get('/', loginControllers.getLogin);          // GET /api/aluno/

module.exports = router;
