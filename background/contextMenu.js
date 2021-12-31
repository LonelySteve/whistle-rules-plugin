import proxy from "./proxy";
import service from "./service";
import storage from "./storage";
import utils from "./utils";

const checkRefreshPage = async () => {
    if (storage.get('auto-refresh') === 'true' && await proxy.get()) {
        utils.refreshCurrentPage();
    }
}
export default {
    async setMenu() {
        try {
            const {
                rules: {
                    list: rules,
                    defaultRulesIsDisabled,
                    allowMultipleChoice
                }
            } = await service.getInitInfo();
            chrome.contextMenus.removeAll();
            chrome.contextMenus.create({
                type: "checkbox",
                title: chrome.i18n.getMessage('defaultRule'),
                checked: !defaultRulesIsDisabled,
                contexts: ['all'],
                documentUrlPatterns: ['http://*/*', 'https://*/*', 'file://*/*'],
                async onclick({checked}) {
                    await service.changeDefaultRule(!!checked);
                    await checkRefreshPage();
                }
            })
            chrome.contextMenus.create({type: 'separator'});
            rules.forEach(rule => {
                chrome.contextMenus.create({
                    title: rule.name,
                    type: 'checkbox',
                    checked: rule.selected,
                    contexts: ['all'],
                    documentUrlPatterns: ['http://*/*', 'https://*/*', 'file://*/*'],
                    async onclick({checked}) {
                        await service.setRuleEnable(rule, !!checked);
                        await checkRefreshPage();
                    }
                });
            });
            chrome.contextMenus.create({type: 'separator'});
            chrome.contextMenus.create({
                type: 'checkbox',
                checked: await proxy.get(),
                title: chrome.i18n.getMessage('enable'),
                contexts: ['all'],
                documentUrlPatterns: ['http://*/*', 'https://*/*', 'file://*/*'],
                async onclick({checked}) {
                    await (checked ? proxy.enable() : proxy.disable())
                    proxy.get();
                }
            })
            chrome.contextMenus.create({
                type: 'checkbox',
                checked: !!allowMultipleChoice,
                title: chrome.i18n.getMessage('tip_multiple'),
                contexts: ['all'],
                documentUrlPatterns: ['http://*/*', 'https://*/*', 'file://*/*'],
                onclick({checked}) {
                    service.setAllowMultipleChoice(!!checked);
                }
            })
            chrome.contextMenus.create({
                type: 'checkbox',
                checked: storage.get('auto-refresh') === 'true',
                title: chrome.i18n.getMessage('tip_refresh'),
                contexts: ['all'],
                documentUrlPatterns: ['http://*/*', 'https://*/*', 'file://*/*'],
                onclick({checked}) {
                    storage.set('auto-refresh', !!checked);
                }
            })
        } catch (e) {
        }
    }
}
