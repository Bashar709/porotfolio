(function () {
  var isLight = localStorage.getItem('theme') === 'light';
  document.documentElement.classList.toggle('light', isLight);
  document.documentElement.classList.toggle('dark', !isLight);
})();
