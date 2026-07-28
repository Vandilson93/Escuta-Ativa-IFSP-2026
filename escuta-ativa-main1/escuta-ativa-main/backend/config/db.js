//onde será feita a coneção com o banco de dados APENAS
const mysql = require('mysql2');

// Configuração da conexão com o banco


// Configuração da conexão com o banco
const db = mysql.createConnection({
  host:  '127.0.0.1',     //& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p
  user: 'root',          
  password: 'ifsp',           
  database: 'escutaAtiva'  
});

//verificacao de conexao
db.connect((err) => {
  if (err) {
    console.error('Erro ao conectar ao banco:', err);
    return;
  }
  console.log('Conectado ao banco de dados MySQL amigos');
});

module.exports = db;// exportando para usar no module onde faremos tudo do banco
