// Amplía las capturas al pulsarlas. Se cierra con el botón, con Esc o pulsando fuera de la imagen.
(function () {
  var viewer = document.getElementById('viewer');
  if (!viewer.showModal) return; // sin soporte, el enlace abre la imagen directamente

  var image = document.getElementById('viewer-img');
  var caption = document.getElementById('viewer-caption');

  document.querySelectorAll('.gallery a').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return; // abrir en otra pestaña
      event.preventDefault();
      var thumb = link.querySelector('img');
      image.width = thumb.getAttribute('width');
      image.height = thumb.getAttribute('height');
      image.src = link.href;
      image.alt = thumb.alt;
      caption.textContent = link.parentElement.querySelector('figcaption').textContent;
      viewer.showModal();
    });
  });

  document.getElementById('viewer-close').addEventListener('click', function () { viewer.close(); });
  viewer.addEventListener('click', function (event) {
    if (event.target !== image && !event.target.closest('.viewer-bar')) viewer.close();
  });
})();
