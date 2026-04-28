const { DataTypes } = require('sequelize');
const db = require('../config/db');

const Mensagem = db.define('mensagens', {
  remetenteId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  destinatarioId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  conteudo: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  dataEnvio: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});

module.exports = Mensagem;
