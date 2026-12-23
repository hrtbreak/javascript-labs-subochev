import { request } from '../modules/ajax.js';
import { trackUrls } from '../modules/trackUrls.js';

// При редактировании заполняем поля данными из API.
export async function trackForm(root, trackId) {
    root.innerHTML =
        '<h1></h1>' +
        '<p class="notice"></p>' +
        '<form class="trackForm">' +
        '<label>Название трека' +
        '<input name="trackName" required></label>' +
        '<label>Исполнитель' +
        '<input name="artistName" required></label>' +
        '<label>Альбом' +
        '<input name="albumName" required></label>' +
        '<label>Длительность, сек.' +
        '<input name="durationSeconds" type="number" min="1" step="1" required></label>' +
        '<div class="actions">' +
        '<button>Сохранить</button>' +
        '<a class="secondary" href="#">Назад</a></div></form>';
    root.querySelector('h1').textContent = trackId ? 'Редактирование трека' : 'Добавление трека';

    const form = root.querySelector('form');
    const notice = root.querySelector('.notice');
    notice.setAttribute('role', 'status');
    const save = form.querySelector('button');
    const url = trackId ? trackUrls.getTrackById(trackId) : trackUrls.getTracks();
    if (trackId) {
        form.hidden = true;
        form.style.display = 'none';
        notice.textContent = 'Загрузка…';

        try {
            const track = await request(url);
            for (const input of form.querySelectorAll('input')) {
                input.value = track[input.name];
            }
            notice.textContent = '';
            form.hidden = false;
            form.style.display = '';
        } catch (error) {
            notice.textContent = error.message;
            return;
        }
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (save.disabled) {
            return;
        }
        const data = Object.fromEntries(new FormData(form));
        data.durationSeconds = Number(data.durationSeconds);
        save.disabled = true;
        notice.textContent = 'Сохранение…';

        try {
            const track = await request(url, trackId ? 'PUT' : 'POST', data);
            if (root.contains(form)) {
                location.hash = 'track/' + encodeURIComponent(track.id);
            }
        } catch (error) {
            notice.textContent = error.message;
            save.disabled = false;
        }
    });
}
