// Экранируем специальные символы перед вставкой текста в HTML.
export function escapeHtml(value) {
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
export function albumCard(album, favorite) {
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
