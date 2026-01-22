const express = require('express');
const router = express.Router();
const connection = require("../database/configDB");
const verifyToken = require('../middlewares/verifyToken');
require('dotenv').config();

router.get('/',async (req,res) => {
    try {
        const sql = "SELECT * FROM trajet"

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

router.post('/addTrajet',async (req,res) => {
    console.log('Requête reçue:', req.body);

    const { day, hour, city, placeAvailable} = req.body;

    try {

        const sql = 'INSERT INTO trajet (day, hour, city, placeAvailable) VALUES (?, ?, ?, ?)';

        const result = await new Promise((resolve, reject) => {
            connection.query(sql, [day, hour, city, placeAvailable], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
  
        console.log('Résultat de l\'insertion dans la DB:', result);
  
        return res.status(201).json({message: "Trajet ajouté"});
    } catch (err) {
        console.error('Erreur lors de l\'ajout du trajet:', err);
        return res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
    
});

router.delete('/deleteTrajet/:id', async(req, res) => {
    const 
        id = req.params.id,
        sql = "DELETE FROM trajet WHERE id = ?";

    connection.query(sql, [id], (err, result) => {
        if(err){
            return res.status(500).send(err);
        }
        res.status(200).send('trajet supprimer');

        
    })
})

router.put('/updateTrajet', async(req,resultat) => {
    const { id, day, hour, city, placeAvailable, classe } = req.body;
    // console.log(req.body);
    console.log("kjdhljdjsugfkjshkfhslkfhlisjflsfj",req.body);
    
    try{

        const sqlTab = [],
        values = [];
        if (day) {
            sqlTab.push('day = ?')
            values.push(day)
        }
        if (hour) {
            sqlTab.push('hour = ?')
            values.push(hour)
        }
        if (city) {
            sqlTab.push('city = ?')
            values.push(city)
        }
        if (placeAvailable) {
            sqlTab.push('placeAvailable = ?')
            values.push(placeAvailable)
            console.log("ici",placeAvailable);
            
        }
        if (classe) {
            sqlTab.push('classe = ?')
            values.push(classe)
        }
        
        values.push(id)
        
        const sql = `UPDATE trajet SET ${sqlTab.join(", ")} WHERE id = ?`;
        await new Promise ((resolve,reject)=> {
           connection.query(sql, values, (err,result) => {
            if (err) {
                return reject(err);
              }
              resolve(result);
        }) 
        })
        const newUser = await new Promise((resolve, reject) => {
    
            const getUserSql = 'SELECT * FROM trajet WHERE id = ?';
        
            connection.query(getUserSql, [id], (err, result) => {
                if (err) {
                    return reject(err);
                  }
                  resolve(result[0]);
                  
            })
        })
        
        resultat.status(200).send({messsage: 'Trajet modifié'}) 
        } catch (err) {
            console.log('erreur', err) ;
    }
})



module.exports = router;