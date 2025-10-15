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
            let proxyUrl = new URL(bStorage.getApiUrl())
            let proxyConfig = {
                mode: 'fixed_servers',
                rules: {
                    bypassList: ["<-loopback>"],
                    proxyForHttp: {
                        scheme: "http",
                        host: proxyUrl.hostname,
                        port: +proxyUrl.port
                    },
                    proxyForHttps: {
                        scheme: "http",
                        host: proxyUrl.hostname,
                        port: +proxyUrl.port
                    }
                }
            };

            chrome.proxy.settings.set({ value: proxyConfig, scope: 'regular' }, function () {
                resolve();
            });
        });
    },
    disable() {
        return new Promise(resolve => {
            chrome.proxy.settings.set({ value: { mode: 'system' }, scope: 'regular' }, function () {
                resolve();
            })
        });
    },
    get() {
        return new Promise(resolve => {
            chrome.proxy.settings.get({ incognito: false }, config => {
                let hasEnableWhistleProxy = config.value.mode === 'fixed_servers';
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

