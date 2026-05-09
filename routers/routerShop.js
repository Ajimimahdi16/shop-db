const express = require('express');
const routerShop = express.Router();

const controllerShop = require('../controllers/controllerShop');


routerShop.get('/', controllerShop.index);

routerShop.get ('/:id', controllerShop.show);

module.exports = routerShop;
