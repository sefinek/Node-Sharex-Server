const morgan = require('morgan');

morgan.token('real-ip', req => req.clientRealIP || req.socket.remoteAddress);

morgan.token('route', req => req.url?.split(/[?#]/, 1)[0] || '-');

module.exports = morgan('[:status :method :response-time ms] :route :user-agent :real-ip ":referrer"');
