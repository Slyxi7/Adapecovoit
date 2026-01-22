const express = require('express');
const router = express.Router();
const connection = require("../database/configDB");
const verifyToken = require('../middlewares/verifyToken');
require('dotenv').config();

router.get('/',async (req,res) => {
    try {
        const sql = "SELECT * FROM groupe"

            connection.query(sql,  (err, result) => {
                if (err) {
                    return res.status(500).send(err);
                }
                res.status(200).json(result)
            });
        

    } catch (err) {
        return res.status(400).send(err)
        
    }
});

router.post('/createGroupe',async (req,res) => {
    console.log('Requête reçue:', req.body);

    const { groupName } = req.body;

    try {

        const sql = 'INSERT INTO groupe (groupName) VALUES (?)';

        const result = await new Promise((resolve, reject) => {
            connection.query(sql, [groupName], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
  
        console.log('Résultat de l\'insertion dans la DB:', result);
  
        return res.status(201).json({message: "Groupe crée"});
    } catch (err) {
        console.error('Erreur lors de la création du groupe:', err);
        return res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
    
});

router.delete('/deleteGroupe/:id', async(req, res) => {
    const 
        id = req.params.id,
        sql = "DELETE FROM groupe WHERE id = ?";

    connection.query(sql, [id], (err, result) => {
        if(err){
            return res.status(500).send(err);
        }
        res.status(200).send('groupe supprimer');

        
    })
})

router.put('/updateGroupe', async(req,resultat) => {
    const { id, groupName } = req.body;
    // console.log(req.body);
    console.log("kjdhljdjsugfkjshkfhslkfhlisjflsfj",req.body);
    
    try{

        const sqlTab = [],
        values = [];
        if (groupName) {
            sqlTab.push('groupName = ?')
            values.push(groupName)
        }
        
        values.push(id)
        
        const sql = `UPDATE groupe SET ${sqlTab.join(", ")} WHERE id = ?`;
        await new Promise ((resolve,reject)=> {
           connection.query(sql, values, (err,result) => {
            if (err) {
                return reject(err);
              }
              resolve(result);
        }) 
        })
        const newGroupe = await new Promise((resolve, reject) => {
    
            const getUserSql = 'SELECT * FROM groupe WHERE id = ?';
        
            connection.query(getUserSql, [id], (err, result) => {
                if (err) {
                    return reject(err);
                  }
                  resolve(result[0]);
                  
            })
        })
        
        resultat.status(200).send({messsage: 'Groupe modifié'}) 
        } catch (err) {
            console.log('erreur', err) ;
    }
})



module.exports = router;
