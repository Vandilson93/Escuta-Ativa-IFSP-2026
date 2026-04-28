// model/alunoModel.js
const db = require('../config/db');

const Login = {
    create: ({ nome, email, senha, tipo }, callback) => {
        const query = 'INSERT INTO usuarios (nome, email, senha, tipo) VALUES (?, ?, ?, ?)';
        db.query(query, [nome, email, senha, tipo], callback);
    },

    findUser: (email, senha, callback) => {
        const query = 'SELECT * FROM usuarios WHERE email = ? AND senha = ?';
        db.query(query, [email, senha], callback);
    },

    getAll: (callback) => {
        const query = 'SELECT * FROM usuarios';
        db.query(query, [], callback);
    }
};

module.exports = Login;
