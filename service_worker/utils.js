export default {
    setTitle(title) {
        chrome.action.setTitle({
            title: `${chrome.i18n.getMessage('titleBackground')}${title}`
        });
    },
    refreshCurrentPage() {
        chrome.tabs.reload();
    }
}
