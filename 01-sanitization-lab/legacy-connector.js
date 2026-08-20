const mysql = require('mysql');
const { promisify } = require('util');

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

const queryAsync = promisify(connection.query).bind(connection);

async function getCustomerRecord(userEmail, callback) {
  const query = 'SELECT * FROM users WHERE email = ?';

  const results = await queryAsync(query, [userEmail]);
  console.log('Auditing customer record fetch');
  callback?.(results);
  return results;
}

module.exports = { getCustomerRecord };
