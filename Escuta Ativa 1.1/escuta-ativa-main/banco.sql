-- Drop e recriação do banco para garantir que está limpo
DROP DATABASE IF EXISTS escutaAtiva;

CREATE DATABASE escutaAtiva
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE escutaAtiva;

-- Tabela de usuários (alunos e sócios)
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha VARCHAR(100) NOT NULL,
    tipo ENUM('aluno', 'socio') NOT NULL
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Tabela de mensagens
CREATE TABLE mensagens (
    id INT AUTO_INCREMENT PRIMARY KEY,
    remetente_id INT NOT NULL,
    destinatario_id INT NOT NULL,
    remetente_tipo ENUM('aluno', 'socio') NOT NULL,
    conteudo TEXT NOT NULL,
    prioridade ENUM('baixa', 'media', 'alta', 'critica') DEFAULT 'media',
    enviado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (remetente_id) REFERENCES usuarios(id),
    FOREIGN KEY (destinatario_id) REFERENCES usuarios(id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- adicionando o socio
INSERT INTO usuarios (nome, email, senha, tipo)
VALUES 
('Leandro', 'leandro.costa@ifsp.edu.br', 'socio123', 'socio');
('Leni', 'leni.piacezzi@ifsp.edu.br', 'socio123', 'socio');

-- Verificando os dados

-- & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p --