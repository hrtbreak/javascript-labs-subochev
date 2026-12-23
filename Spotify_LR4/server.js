const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

// Раздаём только перечисленные файлы сборки ЛР6.
const assets = new Map([
    ['/', ['index.html', 'text/html']],
    ['/index.html', ['index.html', 'text/html']],
    ['/bundle.js', ['bundle.js', 'text/javascript']],
    ['/bundle.css', ['bundle.css', 'text/css']],
]);
const { trackRouter } = require('./routes/trackRouter');

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:5500');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }

    const asset = assets.get(req.url.split('?')[0]);
    if (asset && (req.method === 'GET' || req.method === 'HEAD')) {
        const [file, type] = asset;
        return fs.readFile(path.join(__dirname, 'public', file), (error, content) => {
            if (error) {
                res.writeHead(error.code === 'ENOENT' ? 404 : 500);
                return res.end();
            }
            res.writeHead(200, {
                'Content-Type': type + '; charset=utf-8',
                'Cache-Control': 'no-cache',
            });
            res.end(content);
        });
    }
    trackRouter(req, res);
});

if (require.main === module) {
    server.listen(process.env.PORT || 3000, '127.0.0.1', () => {
        console.log('Spotify: http://127.0.0.1:' + server.address().port);
    });
}

module.exports = server;
