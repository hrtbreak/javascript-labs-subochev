const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const trackFile = process.env.TRACK_FILE || path.join(__dirname, '../data/tracks.json');
const readTracks = () => JSON.parse(fs.readFileSync(trackFile, 'utf8'));

// Сначала записываем временный файл, затем заменяем им основное хранилище.
function saveTracks(tracks) {
    fs.writeFileSync(trackFile + '.tmp', JSON.stringify(tracks, null, 2));
    fs.renameSync(trackFile + '.tmp', trackFile);
}

// Оба фильтра работают без учёта регистра.
function findTracks(trackName = '', artistName = '') {
    return readTracks().filter(
        (track) =>
            track.trackName.toLowerCase().includes(trackName.toLowerCase()) &&
            track.artistName.toLowerCase().includes(artistName.toLowerCase())
    );
}

function findTrack(trackId) {
    return readTracks().find((track) => track.id === trackId);
}

function addTrack(trackDetails) {
    const tracks = readTracks();
    const track = { id: randomUUID(), ...trackDetails };
    tracks.push(track);
    saveTracks(tracks);
    return track;
}

function updateTrack(trackId, trackDetails) {
    const tracks = readTracks();
    const index = tracks.findIndex((track) => track.id === trackId);
    if (index === -1) {
        return null;
    }
    tracks[index] = { id: trackId, ...trackDetails };
    saveTracks(tracks);
    return tracks[index];
}

function deleteTrack(trackId) {
    const tracks = readTracks();
    const remainingTracks = tracks.filter((track) => track.id !== trackId);
    if (remainingTracks.length === tracks.length) {
        return false;
    }
    saveTracks(remainingTracks);
    return true;
}

module.exports = { findTracks, findTrack, addTrack, updateTrack, deleteTrack };
