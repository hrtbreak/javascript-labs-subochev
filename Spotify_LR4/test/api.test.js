const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

// Фиксированные данные изолируют тест от изменений рабочего каталога.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'spotify-'));
process.env.TRACK_FILE = path.join(dir, 'tracks.json');
fs.copyFileSync(path.join(__dirname, 'fixtures.json'), process.env.TRACK_FILE);
const server = require('../server');

test('CRUD, filtering, persistence and errors', async () => {
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const base = `http://127.0.0.1:${server.address().port}/api/tracks`;
    const req = async (method, suffix = '', body) => {
        const r = await fetch(base + suffix, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: body === undefined ? undefined : JSON.stringify(body),
        });
        return [r.status, await r.json()];
    };

    try {
        assert.equal((await req('GET'))[1].length, 3);
        assert.equal((await req('GET', '?artistName=sound%20lab'))[1].length, 2);
        const track = {
            trackName: 'Test',
            artistName: 'Sound Lab',
            albumName: 'Lab',
            durationSeconds: 100,
        };
        const [status, created] = await req('POST', '', track);
        assert.equal(status, 201);
        assert.equal((await req('GET', '/' + created.id))[1].trackName, 'Test');
        assert.equal(
            (await req('PUT', '/' + created.id, { ...track, durationSeconds: 120 }))[1]
                .durationSeconds,
            120
        );
        assert.equal(
            JSON.parse(fs.readFileSync(process.env.TRACK_FILE)).find((t) => t.id === created.id)
                .durationSeconds,
            120
        );
        assert.equal((await req('DELETE', '/' + created.id))[0], 200);
        assert.equal((await req('GET', '/' + created.id))[0], 404);
        assert.equal((await req('POST', '', {}))[0], 400);
        assert.equal((await req('PATCH', '/1'))[0], 405);
    } finally {
        await new Promise((resolve) => server.close(resolve));
        fs.rmSync(dir, { recursive: true, force: true });
    }
});
