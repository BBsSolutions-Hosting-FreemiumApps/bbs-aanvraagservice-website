/* Demo-afhandeling voor de klus-intake (AGENTS.md: eigen widget als
   extra laag). Dit script vangt de submit af, valideert en toont het
   voorbeeld-seintje. Zonder JavaScript verstuurt het formulier naar het
   endpoint in het action-attribuut; de honeypot werkt in beide gevallen. */
(function () {
  "use strict";
  var form = document.querySelector("[data-intake-demo]");
  if (!form) { return; }

  var error = form.querySelector(".form__error");
  var result = document.getElementById("form-result");
  var title = form.querySelector(".notification__title");
  var detail = form.querySelector(".notification__detail");
  var submitButton = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    if (data.get("website")) { return; }

    var contact = String(data.get("contact") || "").trim();
    if (
      !String(data.get("naam") || "").trim() ||
      !(contact.indexOf("@") > -1 || contact.replace(/\D/g, "").length >= 8)
    ) {
      error.textContent =
        "Vul je naam en een e-mailadres of telefoonnummer in, dan kunnen we je bereiken.";
      return;
    }

    error.textContent = "";
    var number = 1043 + Math.floor(Math.random() * 50);
    var callback = data.get("terugbellen") === "on";

    title.textContent = "Nieuwe aanvraag #" + number;
    detail.textContent =
      String(data.get("hulp")) +
      ". Wil starten: " +
      String(data.get("start")) +
      (callback ? ". Wil teruggebeld worden." : ".");

    if (result) {
      result.hidden = false;
      result.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "nearest",
      });
    }

    submitButton.textContent = "Aanvraag verstuurd";
  });
})();
