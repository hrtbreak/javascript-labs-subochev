// Передаём результат асинхронного запроса и HTTP-статус в функцию обратного вызова.
class Ajax {
    get(url, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.timeout = 10000;
        xhr.onload = () => {
            try {
                callback(JSON.parse(xhr.responseText), xhr.status);
            } catch {
                callback(null, xhr.status);
            }
        };
        xhr.onerror = () => callback(null, 0);
        xhr.ontimeout = () => callback(null, 0);
        xhr.send();
    }
}

export const ajax = new Ajax();
