import { escapeHtml } from '../components/album-card.mjs';

export function durationLabel(seconds) {
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

// Длительность альбома переводим из секунд в минуты.
export function detailPage(album, favorite) {
    const minutes = Math.round(album.tracks.reduce((sum, track) => sum + track.duration, 0) / 60);
    const spotify =
        'https://open.spotify.com/search/' + encodeURIComponent(album.artist + ' ' + album.title);
    return `<a class="back-link" href="#/">‹ Все альбомы</a>
  <section class="album-hero"><img src="${album.cover}" alt="Обложка альбома ${escapeHtml(album.title)}" width="600" height="600"><div><span class="badge rounded-pill">Альбом · ${escapeHtml(album.genre)}</span><h1>${escapeHtml(album.title)}</h1><p class="detail-artist">${escapeHtml(album.artist)}</p><p class="muted">${album.year} · ${album.tracks.length} треков · ${minutes} мин</p><div class="detail-actions"><a class="primary" href="${spotify}" target="_blank" rel="noopener noreferrer">Открыть в Spotify</a><button class="secondary" id="detail-favorite" data-favorite="${album.id}" aria-pressed="${favorite}">${favorite ? '♥ В любимых' : '♡ В любимые'}</button></div></div></section>
  <section class="tracks"><h2>Треки альбома</h2><table><thead><tr><th scope="col">№</th><th scope="col">Название</th><th scope="col">Время</th></tr></thead><tbody>${album.tracks.map((track, index) => '<tr><td>' + (index + 1) + '</td><td>' + escapeHtml(track.title) + '</td><td>' + durationLabel(track.duration) + '</td></tr>').join('')}</tbody></table><p class="credits"><a href="${escapeHtml(album.source)}" target="_blank" rel="noopener noreferrer">Альбом и обложка в Apple Music</a></p></section>`;
}
