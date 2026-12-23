import { request } from '../modules/ajax.js';
import { trackUrls } from '../modules/trackUrls.js';
import { trackCard } from '../components/trackCard.js';

// Фильтрацию выполняет сервер по параметрам поисковой формы.
export function trackList(root) {
    root.innerHTML =
        '<h1>Музыкальный каталог</h1>' +
        '<p class="muted">Треки загружаются с API лабораторной №4.</p>' +
        '<form class="filters">' +
        '<input name="trackName" placeholder="Название трека" aria-label="Название трека">' +
        '<input name="artistName" placeholder="Исполнитель" aria-label="Исполнитель">' +
        '<button>Найти</button>' +
        '<button type="reset" class="secondary">Сбросить</button></form>' +
        '<div class="notice" role="status"></div>' +
        '<section class="cards"></section>';

    const form = root.querySelector('form');
    const notice = root.querySelector('.notice');
    const cards = root.querySelector('.cards');
    let sequence = 0;

    // Счётчик запросов не даёт устаревшему ответу заменить новые результаты.
    async function load() {
        const current = ++sequence;
        cards.replaceChildren();
        notice.className = 'notice';
        notice.textContent = 'Загрузка…';

        try {
            const url = trackUrls.getTracks(
                form.elements.trackName.value.trim(),
                form.elements.artistName.value.trim()
            );
            const tracks = await request(url);
            if (current !== sequence) {
                return;
            }
            notice.textContent = 'Найдено треков: ' + tracks.length;
            tracks.forEach((track) => cards.append(trackCard(track)));
        } catch (error) {
            if (current !== sequence) {
                return;
            }
            notice.className = 'notice error';
            notice.textContent = 'Не удалось загрузить каталог. ' + error.message;
        }
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        load();
    });

    form.addEventListener('reset', () => setTimeout(load, 0));
    load();
}
