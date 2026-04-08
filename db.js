const mysql = require("mysql2");
const conn = mysql.createConnection({password: "admin123"});

function getUser(id) {
  // Vulnerable to SQL injection
  return conn.query("SELECT * FROM users WHERE id = " + id);
}

module.exports = { getUser };
