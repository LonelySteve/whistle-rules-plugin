export default {
    enable() {
        return new Promise(resolve => {
            let url = new URL(bStorage.getApiUrl());
            let proxyObj = {
                scheme: url.protocol.replace(/:$/, ''),
                host: url.hostname,
                port: parseInt(url.port, 10)
            };
            let proxyConfig = {
                mode: 'fixed_servers',
                rules: {
                    proxyForFtp: proxyObj,
                    proxyForHttp: proxyObj,
                    proxyForHttps: proxyObj
                }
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
            chrome.proxy.settings.get({incognito: false}, config => {
                let url = new URL(bStorage.getApiUrl());
                let hasEnableWhistleProxy;
                try {
                    let proxyConfig = config.value.rules.proxyForHttp || config.value.rules.proxyForHttps || config.value.rules.proxyForFtp;
                    hasEnableWhistleProxy = proxyConfig.host === url.hostname && proxyConfig.port === parseInt(url.port, 10) && proxyConfig.scheme === url.protocol.replace(/:$/, '');
                } catch (e) {
                    hasEnableWhistleProxy = false;
                }
                hasEnableWhistleProxy ? bUtils.setTitle(`${chrome.i18n.getMessage('enableTipBackground')}${bStorage.getApiUrl()}`) : bUtils.setTitle(chrome.i18n.getMessage('disableTipBackground'));
                chrome.browserAction.setIcon({
                    path: hasEnableWhistleProxy ? 'icon.png' : 'icon_disabled.png'
                });
                resolve(hasEnableWhistleProxy);
            });
        });
    }
}
