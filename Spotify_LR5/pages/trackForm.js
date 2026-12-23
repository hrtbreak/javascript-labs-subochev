import { ajax } from '../modules/ajax.js';
import { trackUrls } from '../modules/trackUrls.js';

// При редактировании заполняем поля данными из API.
export function trackForm(root, trackId) {
    root.innerHTML =
        '<h1></h1>' +
        '<p class="notice">ЛР5: поля доступны для ввода. Сохранение будет реализовано в ЛР6.</p>' +
        '<form class="trackForm">' +
        '<label>Название трека' +
        '<input name="trackName" required></label>' +
        '<label>Исполнитель' +
        '<input name="artistName" required></label>' +
        '<label>Альбом' +
        '<input name="albumName" required></label>' +
        '<label>Длительность, сек.' +
        '<input name="durationSeconds" type="number" min="1" step="1" required></label>' +
        '<div>' +
        '<a class="secondary" href="#">Назад</a></div></form>';
    root.querySelector('h1').textContent = trackId ? 'Редактирование трека' : 'Добавление трека';

    const form = root.querySelector('form');

    form.addEventListener('submit', (e) => e.preventDefault());
    if (trackId) {
        form.querySelectorAll('input').forEach((input) => (input.disabled = true));
        ajax.get(trackUrls.getTrackById(trackId), (track, status) => {
            if (!root.contains(form)) {
                return;
            }
            if (status !== 200 || !track) {
                root.querySelector('.notice').textContent =
                    'Не удалось загрузить трек. Код: ' + status;
                return;
            }
            for (const name of ['trackName', 'artistName', 'albumName', 'durationSeconds']) {
                form.elements[name].value = track[name];
                form.elements[name].disabled = false;
            }
        });
    }
}
