// 手機版選單開合（其餘功能不需 JS，離線可看）
document.getElementById('navToggle').addEventListener('click', function () {
  document.getElementById('siteNav').classList.toggle('open');
});
document.querySelectorAll('#siteNav a').forEach(function (a) {
  a.addEventListener('click', function () {
    document.getElementById('siteNav').classList.remove('open');
  });
});
