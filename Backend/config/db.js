const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
 host: process.env.MYSQLHOST || 'localhost',
  user: process.env.MYSQLUSER || 'root',
  password: process.env.MYSQLPASSWORD || '',
  database: process.env.MYSQLDATABASE || 'hse_portal',
  port: parseInt(process.env.MYSQLPORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: '-03:00',
  ssl: {
    rejectUnauthorized: false  // Railway usa certificado interno próprio
  }
});

pool.getConnection()
  .then((conn) => {
    console.log('Conexão com MySQL estabelecida com sucesso.');
    conn.release();
  })
  .catch((err) => {
    console.error('Falha ao conectar ao MySQL:', err.message);
    process.exit(1);
  });

module.exports = pool;