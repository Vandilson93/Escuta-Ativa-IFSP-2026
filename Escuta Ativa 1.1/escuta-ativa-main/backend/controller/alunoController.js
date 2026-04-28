const Login = require('../model/alunoModel');

const loginControllers = {

    // -----------------------------
    // CRIAR USUÁRIO
    // -----------------------------
    createLogin: (req, res) => {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({ error: "Todos os campos são obrigatórios." });
        }

        // Apenas alunos podem criar conta (segundo sua validação)
        if (!email.endsWith('@aluno.ifsp.edu.br')) {
            return res.status(400).json({ error: 'E-mail inválido. Use @aluno.ifsp.edu.br' });
        }

        const tipo = "aluno"; // Definindo tipo para criação

        Login.create({ nome, email, senha, tipo }, (err, result) => {
            if (err) {
                console.error("Erro ao criar usuário:", err);
                return res.status(500).json({ error: 'Erro ao criar conta' });
            }

            return res.status(201).json({
                success: true,
                message: 'Conta criada com sucesso! Agora faça login.'
            });
        });

    },

// -----------------------------
// LOGIN DO USUÁRIO
// -----------------------------
login: (req, res) => {
    const email = req.body.email?.trim();
    const senha = req.body.senha?.trim();

    if (!email || !senha) {
        return res.status(400).json({ error: "Email e senha são obrigatórios" });
    }

    Login.findUser(email, senha, (err, result) => {
        if (err) {
            console.error("Erro no MySQL:", err);
            return res.status(500).json({ error: 'Erro no servidor' });
        }

        if (!result || result.length === 0) {
            return res.status(401).json({ error: 'Email ou senha incorretos' });
        }

        const usuario = result[0];

        return res.json({
            message: 'Login autorizado!',
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                tipo: usuario.tipo
            }
        });
    });
},

    // -----------------------------
    // LISTAR TODOS OS USUÁRIOS
    // -----------------------------
    getLogin: (req, res) => {
        Login.getAll((err, results) => {
            if (err) {
                console.error("Erro ao buscar usuários:", err);
                return res.status(500).json({ error: 'Erro ao buscar usuários' });
            }

            res.json(results);
        });
    }
};

module.exports = loginControllers;
