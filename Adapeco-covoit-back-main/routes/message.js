const express = require('express');
const router = express.Router();
const connection = require("../database/configDB");
const verifyToken = require('../middlewares/verifyToken');

router.get('/', (req, res) => {
    connection.query('SELECT * FROM message ORDER BY createdAt DESC LIMIT 50', (err, results) => {
        if (err) {
            res.status(500).json({ error: 'Erreur de récupération des messages' });
        } else {
            res.json(results);
        }
    });
});

router.post('/:id', verifyToken , (req, res) => {
    const { text, authorId, receiverId } = req.body;
    const id_users = req.params.id;

    const sql = `INSERT INTO message (text, authorId, receiverId, id_users) 
                 VALUES (?, ?, ?, ?)`;

    connection.query(sql, [text, authorId, receiverId, id_users], (err, result) => {
        if (err) { 
            return res.status(500).json({message: "Message envoyé"});
        }
        res.status(201).json({ 
            id: result.insertId, 
            text, 
            authorId, 
            receiverId,
            id_users 
        });
    });
});

module.exports = router;
