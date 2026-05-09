const express = require('express');
const app = express();
const port = 3000;

// Importa il middleware per gestire gli errori
const middlewarsServer = require('./middlewars/middlewarServer');
// Importa il middleware per gestire gli errori specifici delle pagine
const middelwarsPageError = require('./middlewars/middelwarsPageErrore');

app.use(express.static('public')); // Serve i file statici dalla cartella "public"

// Middleware per il parsing del corpo delle richieste in formato JSON
app.use(express.json());

const routerShop = require('./routers/routerShop');



app.get('/', (req, res) => {
  res.send('Benvenuti alla mia home del shop!');
});

app.use('/shop', routerShop); // Usa il routerShop per gestire le rotte che iniziano con /shop


// Usa il middleware per gestire gli errori
app.use(middlewarsServer);
// Usa il middleware per gestire gli errori specifici delle pagine
app.use(middelwarsPageError);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});