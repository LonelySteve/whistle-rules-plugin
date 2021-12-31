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
    set(key, value) {
        if(typeof value !== 'string'){
            try{
                value = JSON.stringify(value);
            }catch (e) {
                value = value.toString();
            }
        }
        localStorage.setItem(key, value);
    },
    get(key) {
        let value = localStorage.getItem(key) || '';
        try{
            value = JSON.parse(value);
        }catch (e) {
        }
        return value;
    },
    remove(key) {
        localStorage.removeItem(key);
    }
}
