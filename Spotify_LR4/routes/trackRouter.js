const trackModel = require('../models/trackModel');
function respond(res, status, payload) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(payload));
}

// Собираем тело запроса по частям и проверяем поля до записи в хранилище.
async function readTrackDetails(req) {
    let trackBody = '';
    for await (const chunk of req) {
        trackBody += chunk;
        if (trackBody.length > 65536) {
            throw new Error('Invalid body');
        }
    }
    const track = JSON.parse(trackBody);
    if (
        !track ||
        !['trackName', 'artistName', 'albumName'].every(
            (key) => typeof track[key] === 'string' && track[key].trim()
        ) ||
        !Number.isInteger(track.durationSeconds) ||
        track.durationSeconds <= 0
    ) {
        throw new Error('Invalid track');
    }
    return {
        trackName: track.trackName.trim(),
        artistName: track.artistName.trim(),
        albumName: track.albumName.trim(),
        durationSeconds: track.durationSeconds,
    };
}

// Выбираем обработчик по HTTP-методу и наличию идентификатора в адресе.
async function trackRouter(req, res) {
    try {
        const url = new URL(req.url, 'http://localhost');
        const match = /^\/api\/tracks(?:\/([\w-]+))?\/?$/.exec(url.pathname);
        if (!match) {
            return respond(res, 404, { error: 'Маршрут не найден' });
        }
        const trackId = match[1];

        if (req.method === 'GET') {
            if (!trackId) {
                return respond(
                    res,
                    200,
                    trackModel.findTracks(
                        url.searchParams.get('trackName') || '',
                        url.searchParams.get('artistName') || ''
                    )
                );
            }
            const track = trackModel.findTrack(trackId);
            return track
                ? respond(res, 200, track)
                : respond(res, 404, { error: 'Трек не найден' });
        }
        if ((req.method === 'POST' && !trackId) || (req.method === 'PUT' && trackId)) {
            let trackDetails;

            try {
                trackDetails = await readTrackDetails(req);
            } catch {
                return respond(res, 400, {
                    error: 'Укажи trackName, artistName, albumName и положительное целое durationSeconds',
                });
            }

            if (req.method === 'POST') {
                const track = trackModel.addTrack(trackDetails);
                res.setHeader('Location', '/api/tracks/' + track.id);
                return respond(res, 201, track);
            }
            const track = trackModel.updateTrack(trackId, trackDetails);
            return track
                ? respond(res, 200, track)
                : respond(res, 404, { error: 'Трек не найден' });
        }

        if (req.method === 'DELETE' && trackId) {
            return trackModel.deleteTrack(trackId)
                ? respond(res, 200, { deletedTrackId: trackId })
                : respond(res, 404, { error: 'Трек не найден' });
        }
        res.setHeader('Allow', trackId ? 'GET, PUT, DELETE' : 'GET, POST');
        return respond(res, 405, { error: 'Метод не поддерживается' });
    } catch (error) {
        console.error(error);
        return respond(res, 500, { error: 'Ошибка сервера' });
    }
}

module.exports = { trackRouter };
