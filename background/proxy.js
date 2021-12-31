import storage from "./storage.js";

let type;
let list;
const initList = () => {
    type = storage.get('special-type') || 'black';
    list = storage.get('special-list') || {
        black: [],
        white: [],
    }
    list.white = list.white.map(item => item.trim()).filter(item => !!item);
    list.black = list.black.map(item => item.trim()).filter(item => !!item);
}
initList();
export default {
    enable() {
        return new Promise(resolve => {
            let proxyConfig = {
                mode: 'pac_script',
                pacScript: {
                    data: `
                        let proxy = '${new URL(bStorage.getApiUrl()).host}'
                        const type = '${type}';
                        const list = ${JSON.stringify(list)}[type];
                        function FindProxyForURL(url, host){
                            for (var i = list.length - 1; i >= 0; i--) {
                                if (dnsDomainIs(host, list[i])) {
                                    return type === 'black' ? 'DIRECT' : ('PROXY ' + proxy);
                                }
                            }
                            return type === 'black' ? ('PROXY ' + proxy) : 'DIRECT';
                        }
                    `
                },
            };
            console.log(proxyConfig.pacScript.data);
            chrome.proxy.settings.set({value: proxyConfig, scope: 'regular'}, function () {
                resolve();
            });
        });
    },
    disable() {
        return new Promise(resolve => {
            chrome.proxy.settings.set({value: {mode: 'system'}, scope: 'regular'}, function () {
                resolve();
            })
        });
    },
    get() {
        return new Promise(resolve => {
            chrome.proxy.settings.get({incognito: false}, config => {
                let hasEnableWhistleProxy = config.value.mode === 'pac_script';
                hasEnableWhistleProxy ? bUtils.setTitle(`${chrome.i18n.getMessage('enableTipBackground')}${bStorage.getApiUrl()}`) : bUtils.setTitle(chrome.i18n.getMessage('disableTipBackground'));
                chrome.browserAction.setIcon({
                    path: hasEnableWhistleProxy ? 'icon.png' : 'icon_disabled.png'
                });
                resolve(hasEnableWhistleProxy);
            });
        });
    },
    initList
}

