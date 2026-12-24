/* The resume request form. Submissions are emailed through web3forms.com. */
(function (App) {
  "use strict";

  const ENDPOINT = "https://api.web3forms.com/submit";
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  async function send(data) {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!result.success) throw new Error(result.message || "failed");
  }

  App.initRequestForm = function (site) {
    const text = site.ui.form;
    const form = App.byId("request-form");
    const status = App.byId("form-status");
    const button = App.byId("form-btn");
    const { name: nameField, email: emailField, company: companyField } = form.elements;

    function showStatus(message, type = "") {
      status.textContent = message;
      status.className = `status ${type}`;
    }

    function reject(message, field) {
      showStatus(message, "err");
      if (field) field.focus();
    }

    function setSending(sending) {
      button.disabled = sending;
      button.textContent = sending ? text.sending : text.submit;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const name = nameField.value.trim();
      const email = emailField.value.trim();
      if (!name) return reject(text.missingName, nameField);
      if (!EMAIL_PATTERN.test(email)) return reject(text.invalidEmail, emailField);
      if (!site.formKey || site.formKey.startsWith("PASTE")) return reject(text.notSetUp);

      setSending(true);
      showStatus("");
      try {
        await send({
          access_key: site.formKey,
          subject: text.subject,
          from_name: name,
          name,
          email,
          company: companyField.value.trim(),
          botcheck: "",
        });
        form.reset();
        showStatus(text.sent, "ok");
      } catch {
        showStatus(text.failed.replace("{email}", site.email), "err");
      } finally {
        setSending(false);
      }
    });
  };
})(window.App);
