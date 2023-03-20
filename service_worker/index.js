import storage from "./storage";
import proxy from "./proxy";
import utils from "./utils";
import service from "./service";
import contextMenu from "./contextMenu";

// window.bStorage = storage;
// window.bProxy = proxy;
// window.bUtils = utils;
// window.bService = service;
// window.bContextMenu = contextMenu;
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


