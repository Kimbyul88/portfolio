// PDF로 저장: 접힌 글을 펼치고 이미지를 모두 불러온 뒤 인쇄 창을 엽니다. 닫으면 다시 접습니다
document.querySelectorAll('[data-print]').forEach(function (button) {
  button.hidden = false;
  button.addEventListener('click', async function () {
    button.disabled = true;
    var closed = Array.from(document.querySelectorAll('details:not([open])'));
    closed.forEach(function (d) { d.open = true; });
    window.addEventListener('afterprint', function () {
      closed.forEach(function (d) { d.open = false; });
    }, { once: true });
    var images = Array.from(document.images);
    images.forEach(function (i) { i.loading = 'eager'; });
    await Promise.all(images.map(function (i) { return i.decode().catch(function () {}); }));
    button.disabled = false;
    window.print();
  });
});
