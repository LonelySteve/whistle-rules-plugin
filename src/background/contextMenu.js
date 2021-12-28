import proxy from "./proxy";
import service from "./service";
import storage from "./storage";

export default {
    async setMenu() {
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
            onclick({checked}) {
                service.changeDefaultRule(!!checked);
            }
        })
        chrome.contextMenus.create({type: 'separator'});
        rules.forEach(rule => {
            chrome.contextMenus.create({
                title: rule.name,
                type: 'checkbox',
                checked: rule.selected,
                onclick({checked}) {
                    service.setRuleEnable(rule, !!checked);
                }
            });
        });
        chrome.contextMenus.create({type: 'separator'});
        chrome.contextMenus.create({
            type: 'checkbox',
            checked: await proxy.get(),
            title: chrome.i18n.getMessage('enable'),
            async onclick({checked}) {
                await (checked ? proxy.enable() : proxy.disable())
                proxy.get();
            }
        })
        chrome.contextMenus.create({
            type: 'checkbox',
            checked: !!allowMultipleChoice,
            title: chrome.i18n.getMessage('tip_multiple'),
            onclick({checked}) {
                service.setAllowMultipleChoice(!!checked);
            }
        })
        chrome.contextMenus.create({
            type: 'checkbox',
            checked: storage.get('auto-refresh') === 'true',
            title: chrome.i18n.getMessage('tip_refresh'),
            onclick({checked}) {
                storage.set('auto-refresh', !!checked);
            }
        })
    }
}
