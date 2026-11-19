/* Minimale verbetering voor detail-pop-ups (zie AGENTS.md: pop-ups zijn
   altijd verrijking; zonder dit script blijft de pagina volledig leesbaar).
   Openen: knop met data-dialog-open="<dialog-id>"; sluiten: knop met
   data-dialog-close, of native Escape. */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var openBtn = e.target.closest("[data-dialog-open]");
    if (openBtn) {
      var d = document.getElementById(openBtn.getAttribute("data-dialog-open"));
      if (d && typeof d.showModal === "function") { d.showModal(); }
      return;
    }
    var closeBtn = e.target.closest("[data-dialog-close]");
    if (closeBtn) {
      var dialog = closeBtn.closest("dialog");
      if (dialog) { dialog.close(); }
    }
  });
})();
