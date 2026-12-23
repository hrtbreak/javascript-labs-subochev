import { ajax } from '../modules/ajax.js';
import { trackUrls } from '../modules/trackUrls.js';

// Запрашиваем данные только выбранного трека.
export function trackDetail(root, trackId) {
    root.innerHTML =
        '<section class="detail">' +
        '<a class="secondary" href="#">← К каталогу</a>' +
        '<p class="notice">Загрузка…</p></section>';
    const panel = root.querySelector('.detail');
    ajax.get(trackUrls.getTrackById(trackId), (track, status) => {
        if (!root.contains(panel)) {
            return;
        }
        if (status !== 200 || !track) {
            panel.querySelector('.notice').textContent = 'Не удалось получить трек. Код: ' + status;
            return;
        }
        panel.innerHTML =
            '<a class="secondary" href="#">← К каталогу</a>' +
            '<div class="cover">♫</div>' +
            '<h1></h1>' +
            '<p class="artist"></p>' +
            '<p class="album"></p>' +
            '<p class="duration"></p>' +
            '<a class="green edit">Редактировать</a>';
        panel.querySelector('h1').textContent = track.trackName;
        panel.querySelector('.artist').textContent = 'Исполнитель: ' + track.artistName;
        panel.querySelector('.album').textContent = 'Альбом: ' + track.albumName;
        panel.querySelector('.duration').textContent =
            'Длительность: ' + track.durationSeconds + ' сек.';
        panel.querySelector('.edit').href = '#edit/' + encodeURIComponent(track.id);
    });
}
