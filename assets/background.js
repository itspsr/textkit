const menu = "textkit-selection";
chrome.runtime.onInstalled.addListener(async () => {
  await chrome.contextMenus.removeAll();
  chrome.contextMenus.create({id: menu, title: "Open selection in TextKit", contexts: ["selection"]});
});
chrome.contextMenus.onClicked.addListener(async info => {
  if (info.menuItemId !== menu) return;
  const {supporter} = await chrome.storage.local.get("supporter");
  let hash = "#support";
  if (supporter && info.selectionText) {
    const key = "selection-" + crypto.randomUUID();
    await chrome.storage.session.set({[key]: info.selectionText});
    hash = "#" + key;
  }
  await chrome.tabs.create({url: chrome.runtime.getURL("popup.html") + hash});
});
