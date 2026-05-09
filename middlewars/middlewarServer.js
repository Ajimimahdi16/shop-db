function middlewarsServer ( err, req, res, next){
    res.status(500);
    res.json({ error: 'Internal Server Error' });
}

module.exports = middlewarsServer;