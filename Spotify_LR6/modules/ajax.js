// Fetch возвращает Response даже при ошибках HTTP, поэтому проверяем response.ok.
export async function request(url, method = 'GET', data) {
    const options = { method, signal: AbortSignal.timeout(10000) };
    if (data) {
        options.headers = { 'Content-Type': 'application/json' };
        options.body = JSON.stringify(data);
    }
    const response = await fetch(url, options);
    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'Ошибка API ' + response.status);
    }

    return response.json();
}
