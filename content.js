let pixelsPerSecond = 20;

browser.storage.local.get("scrollSpeed").then((res) => {
  if (res.scrollSpeed) {
    pixelsPerSecond = res.scrollSpeed;
  }
});

browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.scrollSpeed) {
    pixelsPerSecond = changes.scrollSpeed.newValue;
    
    if (isScrolling) {
      stopGpuScroll();
      startGpuScroll();
    }
  }
});

let scrollAnimation = null;
let isScrolling = false;

browser.runtime.onMessage.addListener((message) => {
  if (message.action === "toggle") {
    isScrolling = !isScrolling;
    if (isScrolling) {
      startGpuScroll();
    } else {
      stopGpuScroll();
    }
  }
});

function startGpuScroll() {
  let distanceToBottom = document.body.scrollHeight - window.innerHeight - window.scrollY;
  let durationInMilliseconds = (distanceToBottom / pixelsPerSecond) * 1000;

  document.body.style.willChange = "transform";
  document.body.style.backfaceVisibility = "hidden"; // Stops text shimmer
  document.body.style.transformStyle = "preserve-3d"; // Forces hardware layer

  scrollAnimation = document.body.animate([
    { transform: `translate3d(0px, 0px, 0px)` },
    { transform: `translate3d(0px, -${distanceToBottom}px, 0px)` }
  ], {
    duration: durationInMilliseconds,
    easing: 'linear',
    fill: 'forwards'
  });
}

function stopGpuScroll() {
  if (scrollAnimation) {
    scrollAnimation.pause();
    
    let currentTransform = getComputedStyle(document.body).transform;
    let matrix = new DOMMatrixReadOnly(currentTransform);
    let pixelsTranslated = Math.abs(matrix.m42); 
    
    scrollAnimation.cancel();
    
    document.body.style.willChange = "auto";
    document.body.style.backfaceVisibility = "visible";
    document.body.style.transformStyle = "flat";
    
    window.scrollBy(0, pixelsTranslated);
  }
}
