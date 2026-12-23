import { initialAlbums } from './albums.mjs';
import { albumCard } from './components/album-card.mjs';
import { catalogPage } from './pages/catalog.mjs';
import { detailPage } from './pages/detail.mjs';

const root = document.querySelector('#root');
let albums = initialAlbums.map((album) => ({ ...album }));
let nextId = albums.length + 1;
const favorites = new Set();
let query = '';
let artist = '';
let favoritesOnly = false;

function announce(message) {
    document.querySelector('#announcement').textContent = message;
}

// Объединяем поиск по тексту с фильтрами исполнителя и избранного.
function renderCards() {
    const normalizedQuery = query.trim().toLocaleLowerCase('ru');
    const visible = albums.filter(
        (album) =>
            (!artist || album.artist === artist) &&
            (!favoritesOnly || favorites.has(album.id)) &&
            (album.title + ' ' + album.artist).toLocaleLowerCase('ru').includes(normalizedQuery)
    );
    document.querySelector('#album-grid').innerHTML =
        visible.map((album) => albumCard(album, favorites.has(album.id))).join('') ||
        '<div class="empty"><h3>Пока ничего нет</h3><p>Измените поиск или добавьте альбомы в любимые.</p></div>';
    document.querySelector('#count').textContent =
        'Показано ' + visible.length + ' из ' + albums.length;
    document.querySelector('#copy').disabled = albums.length === 0;
}

// По фрагменту адреса выбираем каталог или страницу альбома.
function route() {
    const match = location.hash.match(/^#\/album\/(\d+)$/);
    if (match) {
        const album = albums.find((item) => item.id === Number(match[1]));
        root.innerHTML = album
            ? detailPage(album, favorites.has(album.id))
            : '<section class="empty">' +
              '<h1>Альбом удалён</h1>' +
              '<a href="#/">Вернуться в каталог</a></section>';
        window.scrollTo(0, 0);
        return;
    }
    favoritesOnly = location.hash === '#/favorites';
    root.innerHTML = catalogPage(albums, favoritesOnly);
    const search = document.querySelector('#search');
    const filter = document.querySelector('#artist');
    if (!albums.some((album) => album.artist === artist)) {
        artist = '';
    }
    search.value = query;
    filter.value = artist;
    search.oninput = () => {
        query = search.value;
        renderCards();
    };
    filter.onchange = () => {
        artist = filter.value;
        renderCards();
    };
    document.querySelector('#browse').onclick = (event) => {
        event.preventDefault();
        document.querySelector('#albums').scrollIntoView({ behavior: 'smooth' });
        search.focus({ preventScroll: true });
    };
    document.querySelector('#copy').onclick = () => {
        const first = albums[0];
        const copy = { ...first, id: nextId++, title: first.title + ' (копия)' };
        albums.push(copy);
        if (favoritesOnly) {
            favorites.add(copy.id);
        }
        query = '';
        artist = '';
        search.value = '';
        filter.value = '';
        renderCards();
        announce('Первая карточка скопирована');
    };
    renderCards();
}

root.addEventListener('click', (event) => {
    const remove = event.target.closest('[data-remove]');
    if (remove) {
        const id = Number(remove.dataset.remove);
        albums = albums.filter((album) => album.id !== id);
        favorites.delete(id);
        // Обновляем список исполнителей после удаления последнего альбома.
        const scroll = window.scrollY;
        route();
        window.scrollTo(0, scroll);
        announce('Альбом удалён');
        return;
    }
    const favorite = event.target.closest('[data-favorite]');
    if (favorite) {
        const id = Number(favorite.dataset.favorite);
        if (favorites.has(id)) {
            favorites.delete(id);
        } else {
            favorites.add(id);
        }
        if (document.querySelector('#album-grid')) {
            renderCards();
        } else {
            favorite.setAttribute('aria-pressed', String(favorites.has(id)));
            favorite.textContent = favorites.has(id) ? '♥ В любимых' : '♡ В любимые';
        }
        announce(favorites.has(id) ? 'Альбом добавлен в любимые' : 'Альбом убран из любимых');
    }
});

window.addEventListener('hashchange', route);
route();
