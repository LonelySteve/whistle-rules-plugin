import axios from "axios";
import storage from "./storage";
import contextMenu from "./contextMenu";

let clientId;
let defaultRules;

const apiUrl = () => storage.getApiUrl()?.replace(/\/$/, '');

export default {
    async getInitInfo() {
        const {data} = await axios.get(`${apiUrl()}/cgi-bin/init?_=${new Date().getTime()}`)
        clientId = data.clientId;
        defaultRules = data.rules.defaultRules;
        return data;
    },
    async setRuleEnable(item, isEnable) {
        return await axios.post(isEnable ? `${apiUrl()}/cgi-bin/rules/select` : `${apiUrl()}/cgi-bin/rules/unselect`, {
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
    },
    async changeDefaultRule(isEnable) {
        return await axios.post(isEnable ? `${apiUrl()}/cgi-bin/rules/enable-default` : `${apiUrl()}/cgi-bin/rules/disable-default`, {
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
    },
    async setAllowMultipleChoice(isAllow) {
        return await axios.post(`${apiUrl()}/cgi-bin/rules/allow-multiple-choice`, {
            clientId,
            allowMultipleChoice: isAllow ? 1 : 0
        })
    }
}
