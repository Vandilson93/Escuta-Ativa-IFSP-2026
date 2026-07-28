const db = require('../config/db');

module.exports = {

  enviarMensagem: (req, res) => {
    const { remetenteId, remetenteTipo, destinatarioId, conteudo, prioridade } = req.body;

    if (!remetenteId || !conteudo)
      return res.status(400).json({ erro: "Dados incompletos" });

    db.query(
      `INSERT INTO mensagens (remetente_id, destinatario_id, remetente_tipo, conteudo, prioridade)
       VALUES (?, ?, ?, ?, ?)`,
      [remetenteId, destinatarioId, remetenteTipo, conteudo, prioridade],
      (err) => {
        if (err) {
          console.error("Erro ao salvar mensagem:", err);
          return res.status(500).json({ erro: "Erro interno" });
        }

        res.json({ ok: true });
      }
    );
  },

  listarMensagensDoUsuario: (req, res) => {
    const usuarioId = req.params.id;

    db.query(
      "SELECT tipo FROM usuarios WHERE id = ?",
      [usuarioId],
      (err, result) => {
        if (err) return res.status(500).json({ erro: "Erro interno" });

        const tipo = result[0].tipo;

        let query;

        if (tipo === "socio") {
          
          query = `
            SELECT m.*, u.nome AS remetente_nome
            FROM mensagens m
            JOIN usuarios u ON u.id = m.remetente_id
            ORDER BY m.enviado_em DESC
          `;
        } else {
          
          query = `
            SELECT m.*, u.nome AS remetente_nome
            FROM mensagens m
            JOIN usuarios u ON u.id = m.remetente_id
            WHERE m.remetente_id = ${usuarioId}
               OR m.destinatario_id = ${usuarioId}
            ORDER BY m.enviado_em DESC
          `;
        }

        db.query(query, (err, results) => {
          if (err) {
            console.error("Erro ao listar mensagens:", err);
            return res.status(500).json({ erro: "Erro interno" });
          }
          res.json(results);
        });
      }
    );
  }
}
