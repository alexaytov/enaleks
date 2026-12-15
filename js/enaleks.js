// Live cake plaque: whatever the visitor types appears on the cake in the hero.
(function () {
  var input = document.getElementById('plaque-input');
  var plaque = document.getElementById('plaque-text');
  if (!input || !plaque) return;

  var fallback = plaque.textContent;
  input.addEventListener('input', function () {
    plaque.textContent = input.value.trim() || fallback;
  });
})();

// Pastry descriptions open in a dialog. The button and the photo both open it;
// Esc, the × button, or a click on the dimmed backdrop close it.
(function () {
  document.querySelectorAll('[data-opens]').forEach(function (button) {
    var sheet = document.getElementById(button.dataset.opens);
    if (!sheet || !sheet.showModal) return;
    var open = function () { sheet.showModal(); };

    button.addEventListener('click', open);
    var photo = button.closest('.pastry').querySelector('img');
    photo.setAttribute('data-zoom', '');
    photo.addEventListener('click', open);

    sheet.addEventListener('click', function (event) {
      if (event.target === sheet) sheet.close();
    });
  });
})();
