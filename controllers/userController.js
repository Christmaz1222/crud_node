const { where } = require('sequelize');
const User = require('../models/User');

exports.getAll = async (req, res) => {
    try {
        const users = await User.findAll();
        res.json(users);
    }catch (error){
        res.status(500).json({ error: error.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        user ? res.json(user): res.status(404).json({ error: 'No encontrado'});
    }catch (error){
        res.status(500).json({ error: error.message });
    }
};

exports.create = async (req, res) => {
    try{
        const user = await User.create(req.body);
        res.status(201).json(user);
    }catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const [updated] = await User.update(req.body, { where: { id: req.params.id } });
        updated ? res.json({ message: 'Actualizado correctamente' }) : res.status(404).json({ error: 'No encontrado' });
    }catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.delete = async (req, res) => {
    try {
        const deleted = await User.destroy({ where: { id: req.params.id } });
        deleted ? res.json({ message: 'Eliminado correctamente' }): res.status(404).json({ error: 'No encontrado' });
    }catch (error){
        res.status(500).json({ error: error.message });
    }
};