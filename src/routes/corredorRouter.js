const express = require('express');
const router = express.Router();
const corredorController = require('../controllers/corredorController');

router.post('/', corredorController.guardarUbicacion);
router.get('/', corredorController.listarCorredores);

module.exports = router;
