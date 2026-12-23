(function () {
  var caja = document.querySelector('[data-agenda]');
  if (!caja) return;
  var dia = caja.querySelector('[name=dia]');
  var aviso = caja.querySelector('[data-aviso]');
  var hoy = new Date();
  dia.min = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0') + '-' + String(hoy.getDate()).padStart(2, '0');
  function valor(n) { var e = caja.querySelector('[name=' + n + ']:checked') || caja.querySelector('[name=' + n + ']'); return e.value.trim(); }
  function actualizar() {
    var fecha = dia.value, texto = 'Hola Tnoris, quiero agendar una reunión.\nServicio: ' + valor('servicio') + '\nHorario: ' + valor('hora');
    aviso.textContent = '';
    if (fecha) {
      var d = new Date(fecha + 'T12:00:00');
      texto += '\nDía: ' + d.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' });
      if (d.getDay() === 0 || d.getDay() === 6) aviso.textContent = 'Atendemos de lunes a viernes. Elige otro día o envíalo y lo coordinamos.';
    }
    if (valor('nombre')) texto += '\nMi nombre: ' + valor('nombre');
    caja.querySelector('[data-enviar=wa]').href = 'https://wa.me/' + caja.dataset.wa + '?text=' + encodeURIComponent(texto);
    caja.querySelector('[data-enviar=correo]').href = 'mailto:tnorischile@gmail.com?subject=' + encodeURIComponent('Reunión con Tnoris') + '&body=' + encodeURIComponent(texto);
  }
  caja.addEventListener('input', actualizar);
  actualizar();
})();
