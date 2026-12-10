import express from 'express';

import {

    cadastrarUsuario

} from '../contrrollers/usuarioController.js'

const router = express.Router();

router.post('/', cadastrarUsuario);

export default router;