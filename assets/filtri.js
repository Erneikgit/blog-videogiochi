(function () {
  var form = document.getElementById("filtri");
  var griglia = document.getElementById("griglia");
  var conto = document.getElementById("conto");
  var nessuna = document.getElementById("nessuna");
  var schede = Array.from(griglia.children);

  // Ignora maiuscole e accenti: "pokemon" trova "Pokémon".
  function piatto(s) {
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }
  function valori(el, campo) {
    return el.dataset[campo].split("|").map(function (v) { return v.trim(); }).filter(Boolean);
  }

  // I menu si riempiono da soli con quello che c'è nelle recensioni.
  ["piattaforma", "genere"].forEach(function (campo) {
    var trovati = new Set();
    schede.forEach(function (s) { valori(s, campo).forEach(function (v) { trovati.add(v); }); });
    Array.from(trovati).sort(function (a, b) { return a.localeCompare(b, "it"); })
      .forEach(function (v) { form.elements[campo].add(new Option(v, v)); });
  });

  function aggiorna() {
    var f = form.elements;
    var q = piatto(f.q.value);
    var ordinate = schede.slice();
    if (f.ordine.value === "voto") {
      ordinate.sort(function (a, b) { return (parseFloat(b.dataset.voto) || 0) - (parseFloat(a.dataset.voto) || 0); });
    } else if (f.ordine.value === "titolo") {
      ordinate.sort(function (a, b) { return a.dataset.titolo.localeCompare(b.dataset.titolo, "it"); });
    }
    var n = 0;
    ordinate.forEach(function (s) {
      var ok = piatto(s.dataset.titolo).includes(q) &&
        (!f.piattaforma.value || valori(s, "piattaforma").includes(f.piattaforma.value)) &&
        (!f.genere.value || valori(s, "genere").includes(f.genere.value)) &&
        (!f.voto.value || parseFloat(s.dataset.voto) >= Number(f.voto.value));
      s.hidden = !ok;
      if (ok) n++;
      griglia.appendChild(s);
    });
    conto.textContent = n === 1 ? "1 recensione" : n + " recensioni";
    nessuna.hidden = n > 0;
  }

  form.hidden = false;
  form.addEventListener("input", aggiorna);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  document.getElementById("azzera").addEventListener("click", function () {
    form.reset(); aggiorna(); form.elements.q.focus();
  });
  aggiorna();
})();
