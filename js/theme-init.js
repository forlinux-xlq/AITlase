/* 在样式表之前同步执行：决定初始主题，避免深色模式用户看到白屏闪烁 */
(function () {
  try {
    var saved = localStorage.getItem('ai-theme');
    var theme = (saved === 'dark' || saved === 'light')
      ? saved
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
