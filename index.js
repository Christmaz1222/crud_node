const express = require('express');
const sequelize = require('./config/db');
const userRoutes = require ('./routes/userRoutes');
require('dotenv').config();

const app = express();
app.use(express.json());

app.use('/api', userRoutes)
const PORT = process.env.PORT || 3000;

sequelize.sync({ force: false })
.then(() =>{
    console.log('Base de Datos sincronizada');
    app.listen(PORT, () => console.log(`Servidor corriendo por el puerto ${PORT}`));
})
.catch(err => console.error('Error al sincronizar la base de datos', err));