import { readFileSync, writeFileSync } from 'node:fs';

const files = ['albums', 'components/album-card', 'pages/catalog', 'pages/detail', 'main'];

// Удаляем модульные объявления перед объединением исходников ЛР3.
const modules = files.map((file) =>
    readFileSync(new URL('../src/' + file + '.mjs', import.meta.url), 'utf8')
        .replace(/^import .*?;\s*$/gm, '')
        .replace(/^export /gm, '')
);
writeFileSync(
    new URL('../app.js', import.meta.url),
    "'use strict';\n(()=>{\n" + modules.join('\n') + '\n})();\n'
);
