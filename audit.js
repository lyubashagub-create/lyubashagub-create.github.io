(() => {
  const form = document.querySelector("#audit-form");
  const result = document.querySelector("#audit-result");
  const messageField = document.querySelector("#audit-message");
  const whatsappLink = document.querySelector("#audit-sms");
  const copyButton = document.querySelector("#audit-copy");
  const status = document.querySelector("#audit-status");

  if (!form || !result || !messageField || !whatsappLink || !copyButton || !status) return;

  const value = (name) => form.elements[name].value.trim();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const lines = [
      "Здравствуйте, Любовь! Хочу заказать «Аудит + старт внедрения» для гостиницы.",
      "Стоимость 29 900 ₽ и условия зачёта 15 000 ₽ в проект внедрения в течение 30 дней понимаю.",
      `Имя: ${value("name")}`,
      `Гостиница: ${value("hotel")}`,
      `Город: ${value("city")}`,
      `Сайт: ${value("url")}`,
      `Телефон: ${value("phone")}`,
    ];

    if (value("task")) lines.push(`Задача: ${value("task")}`);

    const message = lines.join("\n");
    messageField.value = message;
    whatsappLink.href = `https://wa.me/79537401443?text=${encodeURIComponent(message)}`;
    result.hidden = false;
    status.textContent = "";
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(messageField.value);
      status.textContent = "Текст скопирован.";
    } catch {
      messageField.focus();
      messageField.select();
      const copied = document.execCommand("copy");
      status.textContent = copied ? "Текст скопирован." : "Выделите текст и скопируйте его вручную.";
    }
  });
})();
