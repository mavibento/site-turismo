const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Coloque sua senha do MySQL aqui se houver
    database: 'vivabrasil_db'
});

db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar no MySQL:', err.message);
        return;
    }
    console.log('Conectado ao banco MySQL vivabrasil_db!');
});

// Rota para salvar novo contato
app.post('/api/contatos', (req, res) => {
    const { nome, email, whatsapp, destino, mensagem } = req.body;
    const sql = 'INSERT INTO contatos (nome, email, whatsapp, destino, mensagem) VALUES (?, ?, ?, ?, ?)';
    
    db.query(sql, [nome, email, whatsapp, destino, mensagem], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: 'Erro ao salvar contato.' });
        }
        res.status(201).json({ mensagem: 'Contato registrado com sucesso!', id: result.insertId });
    });
});

// Rota para listar contatos
app.get('/api/contatos', (req, res) => {
    db.query('SELECT * FROM contatos ORDER BY data_envio DESC', (err, results) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro ao buscar contatos.' });
        }
        res.json(results);
    });
});

app.listen(3000, () => {
    console.log('Servidor VivaBrasil rodando em http://localhost:3000');
});
