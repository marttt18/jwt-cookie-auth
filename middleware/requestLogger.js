const requestLogger = (req, res, next) => {
    const start = new Date();
    const timeStamp = start.toISOString();
    const method = req.method;
    const url = req.originalUrl;

    res.on("finish", () => {
        const duration = Date.now() - start.getTime();

        console.log(`${timeStamp} | ${method} ${url} | ${res.statusCode} | ${duration}ms`);
    });

    next();
};

export default requestLogger;