import express from 'express';
import dotenv from 'dotenv';
import usuario from '../src/routes/usuario.js'
dotenv.config();

const app = express();
app.use(express.json());
app.use('/usuarios', usuario);

app.use(express.static('src/public'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor ta funcionando caralho, ta rodando aqui seu arrombado https://localhost:${PORT}`)
})