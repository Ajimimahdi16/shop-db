const db = require('../data/db');

function index(req, res) {
    db.query('SELECT * FROM products', (err, results) => {
        if (err) {
            console.error('Errore durante la query al database:', err);
            res.status(500).send('Errore interno del server');
            return;
        }
        res.json(results);
    });
}

function show (req, res) {
    const id = req.params.id;
    db.query('SELECT * FROM products WHERE id = ?', [id], (err, results) => {
        if (err) {
            console.error('Errore durante la query al database:', err);
            res.status(500).send('Errore interno del server');
            return;
        }
        if (results.length === 0) {
            res.status(404).send('Prodotto non trovato');
            return;
        }
        res.json(results[0]);
    });
}

module.exports = { index, show };