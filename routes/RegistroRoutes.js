const express = require('express');

const router = express.Router();

const RegistroController = require('../controllers/RegistroController');


// CRUD
router.get('/', RegistroController.obtenerRegistros);

router.get('/:id', RegistroController.obtenerRegistrosPorID);

router.post('/', RegistroController.crearRegistros);

router.put('/:id', RegistroController.actualizarRegistro);

router.delete('/:id', RegistroController.eliminarRegistro);

module.exports = router;