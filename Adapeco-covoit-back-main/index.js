require('dotenv').config();
const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const socketIo = require('socket.io');
const http = require('http');
const server = http.createServer(app);
const io = socketIo(server);
require("./database/configDB");

app.use(bodyParser.json());

app.use(
    cors({
        origine: "*",
    })
);

const usersRoutes = require("./routes/users");
const messageRoutes = require("./routes/message");
const trajetRoutes = require("./routes/trajet");
const groupeRoutes = require("./routes/groupe");

app.use('/api/users', usersRoutes);
app.use('/api/message',messageRoutes);
app.use('/api/trajet',trajetRoutes);
app.use('/api/groupe',groupeRoutes);

io.on('connection', socket => {
    console.log(`Utilisateur connecté : ${socket.id}`);

    socket.on('SEND_MESSAGE', data => {
        io.emit('MESSAGE', data);
    });

    socket.on('disconnect', () => {
        console.log(`Utilisateur déconnecté : ${socket.id}`);
    });
});

server.listen(5000, () => {
    console.log("App listening on port 5000");
});
