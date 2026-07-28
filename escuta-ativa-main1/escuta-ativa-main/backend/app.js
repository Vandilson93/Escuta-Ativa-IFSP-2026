const express = require('express');
const cors = require('cors');
const path = require('path');

const alunoRoutes = require('./routes/alunoRoutes');
const mensagemRoutes = require('./routes/mensagemRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Arquivos do frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Página inicial
app.get('/', (req, res) => {
  res.redirect('/login');
});

// HTML
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

app.get('/criarConta', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/criarConta.html'));
});

// API
app.use('/api/aluno', alunoRoutes);
app.use('/api/mensagem', mensagemRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
