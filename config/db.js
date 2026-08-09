const { Sequelize } = required('sequelize');
required('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_User,
    process.env.DB_PASS,
    {
        hots: process.env.DB_HOST,
        dialect: 'mysql',
    }
);

module.exports = sequelize;