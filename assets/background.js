const api = globalThis.browser ?? chrome;
const menus = api.contextMenus ?? api.menus;
const menu = "textkit-selection";
api.runtime.onInstalled.addListener(async () => {
  await menus.removeAll();
  menus.create({id: menu, title: "Open selection in TextKit", contexts: ["selection"]});
});
menus.onClicked.addListener(async info => {
  if (info.menuItemId !== menu) return;
  let hash = "";
  if (info.selectionText) {
    const key = "selection-" + crypto.randomUUID();
    await api.storage.session.set({[key]: info.selectionText});
    hash = "#" + key;
  }
  await api.tabs.create({url: api.runtime.getURL("popup.html") + hash});
});
