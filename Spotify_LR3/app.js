'use strict';
(()=>{
// Начальные данные каталога и списки треков для страниц альбомов.
const initialAlbums = [
    {
        'id': 1,
        'title': 'Graduation',
        'artist': 'Kanye West',
        'year': '2007',
        'genre': 'Hip-Hop/Rap',
        'cover': 'assets/album-1.jpg',
        'source': 'https://music.apple.com/us/album/graduation/1442845779?uo=4',
        'tracks': [
            {
                'title': 'Good Morning',
                'duration': 195,
            },
            {
                'title': 'Champion',
                'duration': 168,
            },
            {
                'title': 'Stronger',
                'duration': 312,
            },
            {
                'title': 'I Wonder',
                'duration': 243,
            },
            {
                'title': 'Good Life (feat. T-Pain)',
                'duration': 207,
            },
            {
                'title': "Can't Tell Me Nothing",
                'duration': 272,
            },
            {
                'title': 'Barry Bonds (feat. Lil Wayne)',
                'duration': 204,
            },
            {
                'title': 'Drunk and Hot Girls (feat. Mos Def)',
                'duration': 313,
            },
            {
                'title': 'Flashing Lights',
                'duration': 237,
            },
            {
                'title': 'Everything I Am (feat. DJ Premier)',
                'duration': 227,
            },
            {
                'title': 'The Glory',
                'duration': 213,
            },
            {
                'title': 'Homecoming (feat. Chris Martin)',
                'duration': 204,
            },
            {
                'title': 'Big Brother',
                'duration': 288,
            },
            {
                'title': 'Good Night',
                'duration': 186,
            },
        ],
    },
    {
        'id': 2,
        'title': 'After Hours',
        'artist': 'The Weeknd',
        'year': '2020',
        'genre': 'R&B/Soul',
        'cover': 'assets/album-2.jpg',
        'source': 'https://music.apple.com/us/album/after-hours/1499385848?uo=4',
        'tracks': [
            {
                'title': 'Alone Again',
                'duration': 250,
            },
            {
                'title': 'Too Late',
                'duration': 240,
            },
            {
                'title': 'Hardest To Love',
                'duration': 211,
            },
            {
                'title': 'Scared To Live',
                'duration': 191,
            },
            {
                'title': 'Snowchild',
                'duration': 247,
            },
            {
                'title': 'Escape From LA',
                'duration': 356,
            },
            {
                'title': 'Heartless',
                'duration': 198,
            },
            {
                'title': 'Faith',
                'duration': 283,
            },
            {
                'title': 'Blinding Lights',
                'duration': 200,
            },
            {
                'title': 'In Your Eyes',
                'duration': 238,
            },
            {
                'title': 'Save Your Tears',
                'duration': 216,
            },
            {
                'title': 'Repeat After Me (Interlude)',
                'duration': 196,
            },
            {
                'title': 'After Hours',
                'duration': 361,
            },
            {
                'title': 'Until I Bleed Out',
                'duration': 190,
            },
        ],
    },
    {
        'id': 3,
        'title': 'Happier Than Ever',
        'artist': 'Billie Eilish',
        'year': '2021',
        'genre': 'Alternative',
        'cover': 'assets/album-3.jpg',
        'source': 'https://music.apple.com/us/album/happier-than-ever/1564530526?uo=4',
        'tracks': [
            {
                'title': 'Getting Older',
                'duration': 244,
            },
            {
                'title': "I Didn't Change My Number",
                'duration': 158,
            },
            {
                'title': 'Billie Bossa Nova',
                'duration': 197,
            },
            {
                'title': 'my future',
                'duration': 210,
            },
            {
                'title': 'Oxytocin',
                'duration': 210,
            },
            {
                'title': 'GOLDWING',
                'duration': 152,
            },
            {
                'title': 'Lost Cause',
                'duration': 212,
            },
            {
                'title': "Halley's Comet",
                'duration': 235,
            },
            {
                'title': 'Not My Responsibility',
                'duration': 228,
            },
            {
                'title': 'OverHeated',
                'duration': 214,
            },
            {
                'title': 'Everybody Dies',
                'duration': 207,
            },
            {
                'title': 'Your Power',
                'duration': 246,
            },
            {
                'title': 'NDA',
                'duration': 196,
            },
            {
                'title': 'Therefore I Am',
                'duration': 174,
            },
            {
                'title': 'Happier Than Ever',
                'duration': 299,
            },
            {
                'title': 'Male Fantasy',
                'duration': 195,
            },
        ],
    },
    {
        'id': 4,
        'title': 'Radical Optimism',
        'artist': 'Dua Lipa',
        'year': '2024',
        'genre': 'Pop',
        'cover': 'assets/album-4.jpg',
        'source': 'https://music.apple.com/us/album/radical-optimism/1745741774?uo=4',
        'tracks': [
            {
                'title': 'End Of An Era',
                'duration': 196,
            },
            {
                'title': 'Houdini',
                'duration': 186,
            },
            {
                'title': 'Training Season',
                'duration': 209,
            },
            {
                'title': 'These Walls',
                'duration': 218,
            },
            {
                'title': 'Whatcha Doing',
                'duration': 198,
            },
            {
                'title': 'French Exit',
                'duration': 201,
            },
            {
                'title': 'Illusion',
                'duration': 189,
            },
            {
                'title': 'Falling Forever',
                'duration': 223,
            },
            {
                'title': 'Anything For Love',
                'duration': 142,
            },
            {
                'title': 'Maria',
                'duration': 188,
            },
            {
                'title': 'Happy For You',
                'duration': 246,
            },
        ],
    },
    {
        'id': 5,
        'title': 'Demon Days',
        'artist': 'Gorillaz',
        'year': '2005',
        'genre': 'Alternative',
        'cover': 'assets/album-5.jpg',
        'source': 'https://music.apple.com/us/album/demon-days/850571319?uo=4',
        'tracks': [
            {
                'title': 'Intro',
                'duration': 63,
            },
            {
                'title': 'Last Living Souls',
                'duration': 190,
            },
            {
                'title': 'Kids with Guns',
                'duration': 226,
            },
            {
                'title': 'O Green World',
                'duration': 272,
            },
            {
                'title': 'Dirty Harry (feat. Bootie Brown)',
                'duration': 224,
            },
            {
                'title': 'Feel Good Inc. (feat. David Jolicoeur, Kelvin Mercer & Vincent Mason)',
                'duration': 221,
            },
            {
                'title': 'El Mañana',
                'duration': 230,
            },
            {
                'title': 'Every Planet We Reach Is Dead',
                'duration': 293,
            },
            {
                'title': 'November Has Come',
                'duration': 161,
            },
            {
                'title': 'All Alone (feat. Martina Topley-Bird & Roots Manuva)',
                'duration': 210,
            },
            {
                'title': 'White Light',
                'duration': 128,
            },
            {
                'title': 'DARE (feat. Shaun Ryder & Roses Gabor)',
                'duration': 244,
            },
            {
                'title': "Fire Coming out of the Monkey's Head",
                'duration': 196,
            },
            {
                'title': "Don't Get Lost in Heaven",
                'duration': 120,
            },
            {
                'title': 'Demon Days',
                'duration': 269,
            },
        ],
    },
    {
        'id': 6,
        'title': '25',
        'artist': 'Adele',
        'year': '2015',
        'genre': 'Pop',
        'cover': 'assets/album-6.jpg',
        'source': 'https://music.apple.com/us/album/25/1544494115?uo=4',
        'tracks': [
            {
                'title': 'Hello',
                'duration': 296,
            },
            {
                'title': 'Send My Love (To Your New Lover)',
                'duration': 223,
            },
            {
                'title': 'I Miss You',
                'duration': 349,
            },
            {
                'title': 'When We Were Young',
                'duration': 291,
            },
            {
                'title': 'Remedy',
                'duration': 245,
            },
            {
                'title': 'Water Under the Bridge',
                'duration': 240,
            },
            {
                'title': 'River Lea',
                'duration': 225,
            },
            {
                'title': 'Love in the Dark',
                'duration': 286,
            },
            {
                'title': 'Million Years Ago',
                'duration': 227,
            },
            {
                'title': 'All I Ask',
                'duration': 272,
            },
            {
                'title': 'Sweetest Devotion',
                'duration': 252,
            },
        ],
    },
];

// Экранируем специальные символы перед вставкой текста в HTML.
function escapeHtml(value) {
    return String(value).replace(
        /[&<>"']/g,
        (character) =>
            ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;',
            })[character]
    );
}

// Состояние кнопки избранного зависит от текущего набора любимых альбомов.
function albumCard(album, favorite) {
    return `<article class="album-card">
    <a class="cover-link" href="#/album/${album.id}" aria-label="Подробнее об альбоме ${escapeHtml(album.title)}">
      <img src="${album.cover}" alt="Обложка альбома ${escapeHtml(album.title)}" width="600" height="600">
      <span class="open-album" aria-hidden="true">↗</span>
    </a>
    <div class="card-meta"><span class="badge rounded-pill">${escapeHtml(album.genre)}</span><span>${album.year}</span></div>
    <h3><a href="#/album/${album.id}">${escapeHtml(album.title)}</a></h3>
    <p class="artist-name">${escapeHtml(album.artist)}</p>
    <div class="card-actions">
      <button class="favorite ${favorite ? 'selected' : ''}" data-favorite="${album.id}" aria-label="${favorite ? 'Убрать из любимых' : 'Добавить в любимые'} ${escapeHtml(album.title)}" aria-pressed="${favorite}">${favorite ? '♥' : '♡'}</button>
      <a href="#/album/${album.id}">Подробнее</a>
      <button class="remove" data-remove="${album.id}" aria-label="Удалить ${escapeHtml(album.title)}">Удалить</button>
    </div>
  </article>`;
}


// Set исключает повторяющиеся имена из списка исполнителей.
function catalogPage(albums, favoritesOnly) {
    const artists = [...new Set(albums.map((album) => album.artist))];
    return `<section class="hero">
    <div class="hero-copy"><p class="overline">ТВОЯ МУЗЫКА. ТВОЁ НАСТРОЕНИЕ.</p><h1>${favoritesOnly ? 'Любимые<br>альбомы' : 'На повторе<span>.</span>'}</h1>
    <p>${favoritesOnly ? 'Всё, к чему хочется возвращаться.' : 'От Graduation до After Hours.<br>Найди альбом, который звучит как ты.'}</p>
    <a href="#albums" class="primary" id="browse">Выбрать альбом</a></div>
    <div class="hero-art" aria-hidden="true"><div class="vinyl"></div><img src="assets/album-1.jpg" alt="" width="600" height="600"><span>СЛУШАЙ. ЧУВСТВУЙ. ПОВТОРЯЙ.</span></div>
  </section>
  <section class="catalog" id="albums"><div class="section-heading"><div><h2>${favoritesOnly ? 'Сохранено тобой' : 'Альбомы для тебя'}</h2><p id="count" role="status"></p></div><button id="copy" class="secondary">Копировать первую карточку</button></div>
    <div class="filters"><label class="search-field"><span>Поиск</span><input type="search" id="search" placeholder="Альбом или исполнитель" autocomplete="off"></label><label><span>Исполнитель</span><select id="artist"><option value="">Все исполнители</option>${artists.map((artist) => '<option>' + escapeHtml(artist) + '</option>').join('')}</select></label></div>
    <div class="album-grid" id="album-grid"></div>
  </section>`;
}


function durationLabel(seconds) {
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

// Длительность альбома переводим из секунд в минуты.
function detailPage(album, favorite) {
    const minutes = Math.round(album.tracks.reduce((sum, track) => sum + track.duration, 0) / 60);
    const spotify =
        'https://open.spotify.com/search/' + encodeURIComponent(album.artist + ' ' + album.title);
    return `<a class="back-link" href="#/">‹ Все альбомы</a>
  <section class="album-hero"><img src="${album.cover}" alt="Обложка альбома ${escapeHtml(album.title)}" width="600" height="600"><div><span class="badge rounded-pill">Альбом · ${escapeHtml(album.genre)}</span><h1>${escapeHtml(album.title)}</h1><p class="detail-artist">${escapeHtml(album.artist)}</p><p class="muted">${album.year} · ${album.tracks.length} треков · ${minutes} мин</p><div class="detail-actions"><a class="primary" href="${spotify}" target="_blank" rel="noopener noreferrer">Открыть в Spotify</a><button class="secondary" id="detail-favorite" data-favorite="${album.id}" aria-pressed="${favorite}">${favorite ? '♥ В любимых' : '♡ В любимые'}</button></div></div></section>
  <section class="tracks"><h2>Треки альбома</h2><table><thead><tr><th scope="col">№</th><th scope="col">Название</th><th scope="col">Время</th></tr></thead><tbody>${album.tracks.map((track, index) => '<tr><td>' + (index + 1) + '</td><td>' + escapeHtml(track.title) + '</td><td>' + durationLabel(track.duration) + '</td></tr>').join('')}</tbody></table><p class="credits"><a href="${escapeHtml(album.source)}" target="_blank" rel="noopener noreferrer">Альбом и обложка в Apple Music</a></p></section>`;
}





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

})();
