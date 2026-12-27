// Resalta a la vez una nota del margen y el número del texto al que pertenece.
(function () {
  var refs = document.querySelectorAll('.ref');

  function mark(ref) {
    document.querySelectorAll('.is-marked').forEach(function (el) {
      el.classList.remove('is-marked');
    });
    ref.classList.add('is-marked');
    document.querySelector(ref.hash).classList.add('is-marked');
  }

  refs.forEach(function (ref) {
    var note = document.querySelector(ref.hash);
    [ref, note].forEach(function (el) {
      el.addEventListener('mouseenter', function () { mark(ref); });
      el.addEventListener('focusin', function () { mark(ref); });
      el.addEventListener('click', function () { mark(ref); });
    });
  });
})();
