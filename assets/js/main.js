(function () {
  // Menü auf dem Smartphone
  var knopf = document.querySelector('.nav-schalter');
  var menue = document.getElementById('hauptmenue');
  if (knopf && menue) {
    knopf.addEventListener('click', function () {
      var offen = menue.classList.toggle('offen');
      knopf.setAttribute('aria-expanded', offen ? 'true' : 'false');
      knopf.textContent = offen ? 'Schließen' : 'Menü';
    });
  }

  // Kontaktformular: bereitet eine E-Mail im eigenen Mailprogramm vor, es werden keine Daten übertragen
  var form = document.getElementById('kontaktformular');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements['name'].value.trim();
      var mail = form.elements['email'].value.trim();
      var fehler = form.querySelector('.formular-fehler');
      if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) {
        fehler.style.display = 'block';
        (name ? form.elements['email'] : form.elements['name']).focus();
        return;
      }
      fehler.style.display = 'none';
      var thema = form.elements['thema'].value;
      var text = 'Hallo Janne,\n\n' + form.elements['nachricht'].value.trim() + '\n\nViele Grüße\n' + name + '\n' + mail;
      window.location.href = 'mailto:kontakt@janneott.de?subject=' + encodeURIComponent('Anfrage: ' + thema) + '&body=' + encodeURIComponent(text);
    });
  }
})();
