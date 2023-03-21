import storage from "./storage";
import {stringify} from 'qs'
import utils from './utils.js'

let clientId;
let defaultRules;

const apiUrl = async () => (await storage.getApiUrl())?.replace(/\/$/, '');
export default {
    async getInitInfo() {
        const res = await fetch(`${await apiUrl()}/cgi-bin/init?_=${new Date().getTime()}`)
        const data = await res.json()
        clientId = data.clientId;
        defaultRules = data.rules.defaultRules;
        let rulesActive = data.rules.list?.filter(item => item.selected)?.length ?? 0
        if (!data.rules.defaultRulesIsDisabled) {
            rulesActive++
        }
        utils.setBadge(rulesActive)
        return data;
    },
    async setRuleEnable(item, isEnable) {
        return await fetch(isEnable ? `${await apiUrl()}/cgi-bin/rules/select` : `${await apiUrl()}/cgi-bin/rules/unselect`, {
            method: 'post', headers: {
                Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded'
            }, body: stringify({
                clientId,
                name: item.name,
                value: item.data,
                selected: true,
                active: true,
                key: `w-reactkey-${item.index + 2}`,
                icon: 'checkbox',
                hide: false,
                changed: false
            })
        })
    },
    async changeDefaultRule(isEnable) {
        return await fetch(isEnable ? `${await apiUrl()}/cgi-bin/rules/enable-default` : `${await apiUrl()}/cgi-bin/rules/disable-default`, {
            method: 'post', headers: {
                Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded'
            }, body: stringify({
                clientId,
                name: 'Default',
                fixed: true,
                value: defaultRules,
                selected: true,
                isDefault: true,
                active: true,
                key: 'w-reactkey-1',
                icon: 'checkbox'
            })
        })
    },
    async setAllowMultipleChoice(isAllow) {
        return await fetch(`${await apiUrl()}/cgi-bin/rules/allow-multiple-choice`, {
            method: 'post', headers: {
                Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded'
            }, body: stringify({
                clientId, allowMultipleChoice: isAllow ? 1 : 0
            })
        })
    }
}
