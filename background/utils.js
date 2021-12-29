export default {
    setTitle(title) {
        chrome.browserAction.setTitle({
            title: `${chrome.i18n.getMessage('titleBackground')}${title}`
        });
    },
    refreshCurrentPage() {
        chrome.tabs.getSelected(tab => {
            if(tab.url.startsWith('http')){
                chrome.tabs.executeScript(tab.id, {
                    code: 'window.location.reload()'
                }, () => {
                })
            }
        });
    }
}
