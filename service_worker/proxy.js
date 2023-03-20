import storage from "./storage.js";
import utils from "./utils.js";

const fetchList = async () => {
    const type = (await storage.get('special-type')) || 'black';
    const list = (await storage.get('special-list')) || {
        black: [],
        white: [],
    }
    list.white = list.white.map(item => item.trim()).filter(item => !!item);
    list.black = list.black.map(item => item.trim()).filter(item => !!item);
    return {type, list}
}
export default {
    enable() {
        return new Promise(async resolve => {
            const {type, list} = await fetchList();
            let proxyConfig = {
                mode: 'pac_script',
                pacScript: {
                    data: `
                        let proxy = '${new URL(await storage.getApiUrl()).host}'
                        const type = '${type}';
                        const list = ${JSON.stringify(list)}[type];
                        function FindProxyForURL(url, host){
                            for (var i = list.length - 1; i >= 0; i--) {
                                if (shExpMatch(host, list[i])) {
                                    return type === 'black' ? 'DIRECT' : ('PROXY ' + proxy);
                                }
                            }
                            return type === 'black' ? ('PROXY ' + proxy) : 'DIRECT';
                        }
                    `
                },
            };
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
            chrome.proxy.settings.get({incognito: false}, async config => {
                let hasEnableWhistleProxy = config.value.mode === 'pac_script';
                hasEnableWhistleProxy ? utils.setTitle(`${chrome.i18n.getMessage('enableTipBackground')}${await storage.getApiUrl()}`) : utils.setTitle(chrome.i18n.getMessage('disableTipBackground'));
                chrome.action.setIcon({
                    path: hasEnableWhistleProxy ? 'icon.png' : 'icon_disabled.png'
                });
                resolve(hasEnableWhistleProxy);
            });
        });
    },
    initList: fetchList
}

