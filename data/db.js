const mySql = require('mysql2');
const connection = mySql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123qwasZX?',
    database: 'shop_db'


});    

connection.connect((err) => {
        if (err) {
            console.error('Errore di connessione al database:', err);
            return;
        }
        console.log('Connesso al database MySQL');
    });

    module.exports = connection;