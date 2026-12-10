import db from '../database/db.js';

export const cadastrarUsuario = (req, res) => {

    const {nome, eemail, cpf, senha} = req.body;

    const sql = 'INSERT INTO usuarios (nome, eemail, cpf, senha) VALUES (?,?,?,?)';
    db.query(sql, [nome, eemail, cpf, senha], err => {
        if(err) return res.status(500).json({ erro: 'Erro ao cadastrar usuário'});
        res.json({mensagem: 'Usuário cadastrado com sucesso!'})
    })
}