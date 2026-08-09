const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/users',userController.getAll);
router.get('/users/:id', userController.getById);
router.get('/users', userController.create);
router.get('/users/:id', userController.update);
router.get('/users/:id', userController.delete);

module.exports = router;