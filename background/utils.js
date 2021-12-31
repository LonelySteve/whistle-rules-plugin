export default {
    setTitle(title) {
        chrome.browserAction.setTitle({
            title: `${chrome.i18n.getMessage('titleBackground')}${title}`
        });
    },
    refreshCurrentPage() {
        chrome.tabs.reload();
    }
}
