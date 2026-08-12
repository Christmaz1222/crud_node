const User = require('../models/User');
const bcrypt = require('bcriptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const user = await User.create({ ...req.body, password: hashedPassword });
        res.status(201).json({ message: 'Usuario registrado', userId: user.id });
        }catch(error){
            res.status(500).json({ error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const user = await User.findOne ({ where: { email: req.body.email } });
        if(!user || !(await bcrypt.compare(req.body.password, user.password)))
        {
            return res.status(401).json({ error: 'Credenciales invalidas' });
        }
        const token = jwt.sign(
            { id: user.id, role:user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.json({ token })
    }catch(error){
        res.status(500).json({ error: error.message });
    }
};