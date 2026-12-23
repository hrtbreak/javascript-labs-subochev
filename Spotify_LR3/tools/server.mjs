import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript',
    '.mjs': 'text/javascript',
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
};

// Локальный HTTP-сервер отдаёт файлы проекта.
http.createServer(async (req, res) => {
    try {
        const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
        const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
        if (
            path.relative(root, file).startsWith('..') ||
            path.isAbsolute(path.relative(root, file))
        ) {
            throw new Error('path');
        }
        const data = await readFile(file);
        res.writeHead(200, {
            'Content-Type': types[path.extname(file)] || 'application/octet-stream',
        });
        res.end(data);
    } catch {
        res.writeHead(404);
        res.end('Not found');
    }
}).listen(8080, '127.0.0.1', () => console.log('http://127.0.0.1:8080'));
