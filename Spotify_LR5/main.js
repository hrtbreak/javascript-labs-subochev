import { trackList } from './pages/trackList.js';
import { trackDetail } from './pages/trackDetail.js';
import { trackForm } from './pages/trackForm.js';

const trackRoot = document.getElementById('trackRoot');

// Фрагмент URL определяет страницу без перезагрузки документа.
function renderTrackPage() {
    const route = location.hash.slice(1);
    const [page, id] = route.split('/');
    if (page === 'add') {
        trackForm(trackRoot);
    } else if (page === 'edit' && id) {
        trackForm(trackRoot, decodeURIComponent(id));
    } else if (page === 'track' && id) {
        trackDetail(trackRoot, decodeURIComponent(id));
    } else {
        trackList(trackRoot);
    }
}

window.addEventListener('hashchange', renderTrackPage);
renderTrackPage();
