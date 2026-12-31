(function () {
  var config = window.LOCALCREW_CHECKOUT || {};
  var waitlist = "mailto:crenshawvisuals@gmail.com?subject=LocalCrew%20waitlist";

  function checkout(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      var url = new URL(value.trim());
      return url.protocol === "https:" ? url.href : null;
    } catch (e) {
      return null;
    }
  }

  var links = { basic: checkout(config.basic), pro: checkout(config.pro) };
  document.querySelectorAll("[data-checkout]").forEach(function (button) {
    var plan = button.getAttribute("data-checkout");
    button.href = waitlist;
    button.textContent = "Coming soon, join waitlist";
    button.removeAttribute("target");
    button.removeAttribute("rel");

    if (plan === "basic" || plan === "pro") {
      if (links[plan]) {
        button.href = links[plan];
        button.textContent = "Start free trial";
        button.target = "_blank";
        button.rel = "noopener noreferrer";
      }
    } else if (links.basic || links.pro) {
      button.href = "#pricing";
      button.textContent = "Start free trial";
    }
  });

  var note = document.getElementById("checkout-note");
  if (note && links.basic && links.pro) note.hidden = true;
  else if (note && (links.basic || links.pro)) note.textContent = "Some checkout options are still opening. Use the waitlist button for any plan that is not available yet.";
})();
