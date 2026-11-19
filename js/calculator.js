/* Calculator voor de sectie "Levert het je iets op?".
   Eigen widget als extra laag (AGENTS.md): de uitgangsstaat staat
   statisch in de HTML; dit script herberekent de uitkomst bij invoer. */
(function () {
  "use strict";
  var root = document.querySelector("[data-calculator]");
  if (!root) { return; }

  var euro = new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });

  var applications = root.querySelector('[data-calc="applications"]');
  var conversion = root.querySelector('[data-calc="conversion"]');
  var jobValue = root.querySelector('[data-calc="jobValue"]');
  var costs = root.querySelector('[data-calc="costs"]');
  var plan = root.querySelector('[data-calc="plan"]');
  var ai = root.querySelector('[data-calc="ai"]');

  var total = root.querySelector('[data-out="total"]');
  var jobs = root.querySelector('[data-out="jobs"]');
  var breakeven = root.querySelector('[data-out="breakeven"]');

  function number(input) {
    var value = Number(input.value);
    return Number.isFinite(value) ? value : 0;
  }

  function calculate() {
    var rate = number(conversion) / 100;
    var profitPerJob = number(jobValue) * (1 - number(costs) / 100);
    var done = number(applications) * rate;
    var monthlyCosts = number(plan) + number(ai);
    return {
      jobs: done,
      profitPerJob: profitPerJob,
      total: done * profitPerJob - monthlyCosts,
      breakEven: rate * profitPerJob > 0 ? Math.ceil(monthlyCosts / (rate * profitPerJob)) : null,
    };
  }

  function render() {
    var result = calculate();
    total.textContent = euro.format(result.total);
    total.classList.toggle("calculator__total--negative", result.total < 0);
    jobs.textContent =
      "Gemiddeld " +
      result.jobs.toLocaleString("nl-NL", { maximumFractionDigits: 1 }) +
      " klussen per maand, met " +
      euro.format(result.profitPerJob) +
      " over per klus.";
    breakeven.textContent = result.breakEven
      ? "Vanaf " + result.breakEven + " aanvragen per maand speel je quitte. Daaronder levert het je niets op."
      : "Met deze getallen blijft er per klus niets over.";
  }

  root.querySelectorAll(".calculator__preset").forEach(function (button) {
    button.addEventListener("click", function () {
      root.querySelectorAll(".calculator__preset").forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === button));
      });
      applications.value = button.dataset.applications;
      conversion.value = button.dataset.conversion;
      jobValue.value = button.dataset.jobValue;
      costs.value = button.dataset.costs;
      render();
    });
  });

  root.addEventListener("input", render);
  root.addEventListener("change", render);
  render();
})();
