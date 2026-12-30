(function () {
  var forms = document.querySelectorAll("form[data-email-form]");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      var kind = form.getAttribute("data-email-form") || "enquiry";
      var data = new FormData(form);
      if (data.get("company_website")) {
        window.location.href = "thanks.html";
        return;
      }

      var lines = ["EPX website " + kind + " enquiry", ""];
      data.forEach(function (value, key) {
        if (key === "company_website") return;
        lines.push(key + ": " + value);
      });

      var subject = encodeURIComponent("EPX website: " + kind + " enquiry");
      var body = encodeURIComponent(lines.join("\n"));
      window.location.href = "mailto:info@epxtechnologies.co.uk?subject=" + subject + "&body=" + body;
    });
  });
})();
