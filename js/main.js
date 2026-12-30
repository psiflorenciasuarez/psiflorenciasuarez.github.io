(function () {
  var menu = document.querySelector(".menu");
  if (!menu) return;

  var desktop = window.matchMedia("(min-width: 960px)");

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
})();
