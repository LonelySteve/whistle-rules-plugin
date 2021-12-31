export default {
    getApiUrl() {
        return localStorage.getItem('whistle-api-url') || 'http://127.0.0.1:8899';
    },
    setApiUrl(value) {
        try {
            new URL(value);
            localStorage.setItem('whistle-api-url', value);
        } catch (e) {

        }
    },
    removeApiUrl() {
        localStorage.removeItem('whistle-api-url');
    },
    set(key, name) {
        localStorage.setItem(key, name);
    },
    get(key) {
        return localStorage.getItem(key) || '';
    },
    remove(key) {
        localStorage.removeItem(key);
    }
}
