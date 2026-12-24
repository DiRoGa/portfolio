// Tema claro u oscuro: usa el que eligió el visitante o, si no ha elegido, el de su sistema.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}

  if (saved !== 'light' && saved !== 'dark') {
    saved = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.dataset.theme = saved;

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('theme');

    function updateLabel() {
      button.textContent = root.dataset.theme === 'dark' ? 'Modo claro' : 'Modo oscuro';
    }

    updateLabel();
    button.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      updateLabel();
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    });
  });
})();
