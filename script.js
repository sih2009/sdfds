// ZEP 월드 주소 변경
function changeWorld(url) {
  const frame = document.getElementById('zep-frame');
  frame.src = url;
}

// 새 창에서 ZEP 열기
function openFullscreen() {
  const currentUrl = document.getElementById('zep-frame').src;
  window.open(currentUrl, '_blank');
}
