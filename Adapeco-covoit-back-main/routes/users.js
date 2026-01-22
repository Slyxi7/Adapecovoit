const express = require('express');
const router = express.Router();
const connection = require("../database/configDB");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const verifyToken = require('../middlewares/verifyToken');
require('dotenv').config();

const secretKey = process.env.JWT_SECRET;

router.post('/register', async (req, res) => {
    console.log('Requête reçue:', req.body);
  
    const { lastname, password, email, firstname, classe } = req.body;
  
    if (!lastname || !password || !email || !firstname || !classe) {
        return res.status(400).json({ message: 'Données manquantes : username, password et email sont requis.' });
    }
  
    try {
        const checkUserSql = 'SELECT * FROM users WHERE email = ?';
  
        const user = await new Promise((resolve, reject) => {
            connection.query(checkUserSql, [email], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
  
        if (user.length > 0) {
            return res.status(400).json({ message: 'Utilisateur déjà existant' });
        }
  
        const hashedPassword = await bcrypt.hash(password, 10);
        const sql = 'INSERT INTO users (lastname, password, email, firstname, classe) VALUES (?, ?, ?, ?, ?)';
  
        const result = await new Promise((resolve, reject) => {
            connection.query(sql, [lastname, hashedPassword, email, firstname, classe], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
  
        console.log('Résultat de l\'insertion dans la DB:', result);
  
        const token = jwt.sign(
            {
                id: result.insertId,
                lastname: lastname,
                firstname: firstname,
                email: email,
                role: 'user',
            },
            secretKey,
            { expiresIn: '1d' }
        );
        console.log('Clé secrète utilisée:', secretKey);
        return res.status(201).json({ token });
    } catch (err) {
        console.error('Erreur lors de l\'inscription:', err);
        return res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
});
router.get('/',async (req,res) => {
    try {
        const sql = "SELECT * FROM users"

        
            connection.query(sql,  (err, result) => {
                if (err) {
                    return res.status(500).send(err);
                }
                res.status(200).json(result)
            });
        

    } catch (err) {
        return res.status(400).send(err)
        
    }
})
router.put('/update', verifyToken , async(req,resultat) => {
    const { id, lastname, password, email, firstname, classe } = req.body;
    // console.log(req.body);
    console.log("kjdhljdjsugfkjshkfhslkfhlisjflsfj",req.body);
    
    try{

        const sqlTab = [],
        values = [];
        if (lastname) {
            sqlTab.push('lastname = ?')
            values.push(lastname)
        }
        if (email) {
            sqlTab.push('email = ?')
            values.push(email)
        }
        if (password) {
            sqlTab.push('password = ?')
            values.push(password)
        }
        if (firstname) {
            sqlTab.push('firstname = ?')
            values.push(firstname)
            console.log("ici",firstname);
            
        }
        if (classe) {
            sqlTab.push('classe = ?')
            values.push(classe)
        }
        
        values.push(id)
        
        const sql = `UPDATE users SET ${sqlTab.join(", ")} WHERE id = ?`;
        await new Promise ((resolve,reject)=> {
           connection.query(sql, values, (err,result) => {
            if (err) {
                return reject(err);
              }
              resolve(result);
        }) 
        })
        const newUser = await new Promise((resolve, reject) => {
    
            const getUserSql = 'SELECT * FROM users WHERE id = ?';
        
            connection.query(getUserSql, [id], (err, result) => {
                if (err) {
                    return reject(err);
                  }
                  resolve(result[0]);
                  
            })
        })
        const user = { 
            id: newUser.id,
            lastname: newUser.lastname,
            password: newUser.password,
            email: newUser.email,
            firstName: newUser.prenom,
            lastName: newUser.nom,
            createdAt: newUser.createdAT
        };
        const token = jwt.sign(
            { id: user.id, lastname: user.lastname , firstName: user.firstName, lastName: user.lastName , createdAt : user.createdAt , email : user.email , password: user.password},
            'secretKey',
            { expiresIn: '1d' });
            
            resultat.status(200).send({messsage: 'Utilisateur modifier',token: token}) 
        } catch (err) {
            console.log('t la bb ! ', err) ;
            
    }
})
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const sql = 'SELECT * FROM users WHERE email = ?';

    connection.query(sql, [email], async (err, results) => {
        if (err) {
            return res.status(500).send({message:'Erreur lors de la connexion'});

        }
        
        if (results.length === 0 || !(await bcrypt.compare(password, results[0].password))) {
            
            console.log(password , "ici le password" , "ici le mdp dcrypter :", results[0].password + results[0].email);
            return res.status(401).send({ message: 'Nom d\'utilisateur ou mot de passe incorrect' });
        }

        const user = { 
            id: results[0].id,
            lastname: results[0].lastname,
            email: results[0].email,
            firstName: results[0].firstname,
            classe: results[0].classe,
            createdAt: results[0].createdAT
        };
        const token = jwt.sign(
            { id: user.id, lastname: user.lastname , firstName: user.firstName, classe: user.classe , createdAt : user.createdAt , email : user.email , password: user.password},
            'secretKey',
            { expiresIn: '1d' });

        res.status(200).send({ token });
    });
});
router.delete('/delete/:id', verifyToken , async(req, res) => {
    const 
        id = req.params.id,
        sql = "DELETE FROM users WHERE id = ?";

    connection.query(sql, [id], (err, result) => {
        if(err){
            return res.status(500).send(err);
        }
        res.status(200).send('Utilisateur supprimer');

        
    })
})
module.exports = router;

// router.post('/login', async (res, req) => {
//     const { email, password } = req.body;
//     const sql = 'SELECT * FROM user WHERE email = ?';
    
//     connection.query(sql, [email], async (err, results) => {
        
//         if (err) {
//           return res.status(500).send({ message: 'Erreur serveur' });
//         }
    
//         if (results.length === 0) {
//           return res.status(401).send({ message: 'Utilisateur non trouvé' });
//         }
//         const user = results[0];
//         const verifPassword = await bcrypt.compare(password, user.password);
//         if (!verifPassword) {
//           return res.status(401).send({ message: 'Mot de passe incorrect' });
//         }
        
//         const token = jwt.sign({ id: user.id, email: user.email, lastname: user.lastname, firstname: user.firstname, role: user.role,}, secretKey, { expiresIn: '1d' });
//         res.status(200).send({ message: 'Connexion réussie', token });
//     });
// });
