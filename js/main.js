(function () {
  var menu = document.querySelector(".menu");
  var desktop = window.matchMedia("(min-width: 960px)");
  var waBase = "https://wa.me/5491139587378?text=";

  if (menu) {
    function syncMenu() {
      if (desktop.matches) {
        menu.setAttribute("open", "");
      } else {
        menu.removeAttribute("open");
      }
    }

    syncMenu();
    desktop.addEventListener("change", syncMenu);

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (!desktop.matches) {
          menu.removeAttribute("open");
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !desktop.matches) {
        menu.removeAttribute("open");
      }
    });
  }

  function waUrl(message) {
    return waBase + encodeURIComponent(message);
  }

  function fieldValue(form, name) {
    var field = form.elements.namedItem(name);
    return field && "value" in field ? String(field.value).trim() : "";
  }

  function showError(form, message) {
    var error = form.querySelector(".form-error");
    if (!error) return;
    error.hidden = !message;
    error.textContent = message || "";
  }

  document.querySelectorAll(".wa-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var kind = form.getAttribute("data-wa-kind");
      var cantidad = fieldValue(form, "cantidad");
      var motivo = fieldValue(form, "motivo");
      var lines = [];

      if (kind === "equipo") {
        var deporte = fieldValue(form, "deporte");
        if (!deporte) {
          showError(form, "Completá el deporte.");
          form.elements.namedItem("deporte").focus();
          return;
        }
        if (!cantidad || Number(cantidad) < 1) {
          showError(form, "Indicá la cantidad de integrantes.");
          form.elements.namedItem("cantidad").focus();
          return;
        }
        lines.push("Hola Florencia, quiero consultar por psicología del deporte para un equipo.");
        lines.push("Deporte: " + deporte);
        lines.push("Cantidad de integrantes: " + cantidad);
        if (motivo) lines.push("Motivo: " + motivo);
      } else if (kind === "capacitacion") {
        var empresa = fieldValue(form, "empresa");
        if (!cantidad || Number(cantidad) < 1) {
          showError(form, "Indicá la cantidad de integrantes.");
          form.elements.namedItem("cantidad").focus();
          return;
        }
        lines.push("Hola Florencia, quiero consultar por una capacitación a equipos (laboral).");
        if (empresa) lines.push("Empresa o rubro: " + empresa);
        lines.push("Cantidad de integrantes: " + cantidad);
        if (motivo) lines.push("Motivo: " + motivo);
      } else {
        return;
      }

      showError(form, "");
      window.location.href = waUrl(lines.join("\n"));
    });
  });
})();
