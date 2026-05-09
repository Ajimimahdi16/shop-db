const middlewarsPageErrore = (err, req, res, next) => {
    res.status(404);
    res.json({ error: 'Page Not Found', message: 'La pagina richiesta non è stata trovata' });
};

module.exports = middlewarsPageErrore;