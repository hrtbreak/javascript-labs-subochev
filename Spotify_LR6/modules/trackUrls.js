// URLSearchParams кодирует значения фильтров для строки запроса.
class TrackUrls {
    constructor() {
        this.baseUrl = '/api/tracks';
    }

    getTracks(trackName = '', artistName = '') {
        const params = new URLSearchParams();
        if (trackName) {
            params.set('trackName', trackName);
        }
        if (artistName) {
            params.set('artistName', artistName);
        }
        return this.baseUrl + (params.size ? '?' + params.toString() : '');
    }

    getTrackById(trackId) {
        return `${this.baseUrl}/${encodeURIComponent(trackId)}`;
    }
}

export const trackUrls = new TrackUrls();
