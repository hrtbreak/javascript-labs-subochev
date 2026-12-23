// Значения из API вставляем через textContent, чтобы браузер считал их текстом.
export function trackCard(track) {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML =
        '<div class="cover" aria-hidden="true">♫</div>' +
        '<h2></h2>' +
        '<p class="muted"></p>' +
        '<p class="album"></p>' +
        '<div class="actions">' +
        '<a class="green">Подробнее</a>' +
        '<a class="secondary">Редактировать</a></div>';
    card.querySelector('h2').textContent = track.trackName;
    card.querySelector('.muted').textContent = track.artistName;
    card.querySelector('.album').textContent =
        track.albumName + ' · ' + track.durationSeconds + ' сек.';
    const links = card.querySelectorAll('a');
    links[0].href = '#track/' + encodeURIComponent(track.id);
    links[1].href = '#edit/' + encodeURIComponent(track.id);
    return card;
}
