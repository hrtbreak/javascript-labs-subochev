import { escapeHtml } from '../components/album-card.mjs';

// Set исключает повторяющиеся имена из списка исполнителей.
export function catalogPage(albums, favoritesOnly) {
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
