function logger(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const timestamp = new Date().toISOString();
    const shortId = req.id ? req.id.slice(0, 8) : '--------';
    const path = req.originalUrl.split('?')[0];
    console.log(
      `[${timestamp}] ${shortId} ${req.method} ${path} ${res.statusCode} - ${duration}ms`
    );
  });

  next();
}

module.exports = logger;