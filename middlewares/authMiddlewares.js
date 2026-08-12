const jwt = require('jsonwebtoken');

exports.verifyToken = (req, res, next) => {
    const authHeader = req.headers['autorization'];
    if(!authHeader) return res.status(403).json({ error: 'Toquen es requerido' });
    
    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if(err) return res.status(401).json({ error: 'Token invalidado o expirado' });
        req.user = decoded;
        next();
    });
};

exports.isAdmin = (req, res, next) => {
    if(req.user.role !== 'admin')
    {
        return res.status(403).json({ error: 'Requiere el rol de administrador' });
    }
    next();
};