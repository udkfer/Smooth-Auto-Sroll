document.getElementById('save').addEventListener('click', () => {
  let speedValue = parseInt(document.getElementById('speed').value, 10);
  
  browser.storage.local.set({ scrollSpeed: speedValue }).then(() => {
    let status = document.getElementById('status');
    status.style.display = 'inline';
    setTimeout(() => { status.style.display = 'none'; }, 1500);
  });
});

browser.storage.local.get("scrollSpeed").then((res) => {
  if (res.scrollSpeed) {
    document.getElementById('speed').value = res.scrollSpeed;
  }
});
