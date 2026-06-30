browser.action.onClicked.addListener((tab) => {
  browser.tabs.sendMessage(tab.id, { action: "toggle" });
});

browser.runtime.onInstalled.addListener(() => {
  browser.menus.create({
    id: "toggle-auto-scroll",
    title: "Toggle Auto Scroll",
    contexts: ["all"] 
  });

  browser.menus.create({
    id: "open-options-page",
    title: "Set Scroll Speed",
    contexts: ["action"]
  });
});

browser.menus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "toggle-auto-scroll") {
    browser.tabs.sendMessage(tab.id, { action: "toggle" });
  } else if (info.menuItemId === "open-options-page") {
    browser.runtime.openOptionsPage();
  }
});
