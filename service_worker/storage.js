const STORAGE_KEY = 'whistle-api-url'
export default {
    async getApiUrl() {
        // return (await this.get(STORAGE_KEY)) || 'http://127.0.0.1:8899'
        return (await this.get(STORAGE_KEY)) || 'http://127.0.0.1:8900'
    },
    async setApiUrl(value) {
        await this.set(STORAGE_KEY, value)
    },
    async removeApiUrl() {
        await this.remove(STORAGE_KEY)
    },
    async set(key, value) {
        try {
            await chrome.storage.local.set({[key]: value})
        } catch (e) {
            console.log(e)
        }
    },
    async get(key) {
        return (await chrome.storage.local.get(key))[key]
    },
    async remove(key) {
        await chrome.storage.local.remove(key)
    }
}
