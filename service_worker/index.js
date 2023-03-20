import storage from "./storage";
import proxy from "./proxy";
import utils from "./utils";
import service from "./service";
import contextMenu from "./contextMenu";


chrome.windows.bStorage = storage;
chrome.windows.bProxy = proxy;
chrome.windows.bUtils = utils;
chrome.windows.bService = service;
chrome.windows.bContextMenu = contextMenu;
(async () => {
    try {
        await service.getInitInfo()
    } catch (e) {
        await proxy.disable()
    } finally {
        await proxy.get()
    }
    chrome.tabs.onCreated.addListener(() => {
        contextMenu.setMenu();
    });
    await contextMenu.setMenu();
})();

const scopes = {
    storage, proxy, service, contextMenu
}
chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
    const {scope, action, params} = message
    console.log(scope, action, params, await scopes[scope]?.[action]?.(...(params ?? [])))
    await sendResponse(await scopes[scope]?.[action]?.(...(params ?? [])) ?? null)
})
