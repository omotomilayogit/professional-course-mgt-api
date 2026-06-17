function logger(req, res, next) {
    const currentTime = new Date().toLocaleString();

    console.log(`${req.method} ${req.url} - ${currentTime}`);

    next();
}

module.exports = logger;
