(() => {
  const english = document.documentElement.lang === "en";
  const subject = english ? "Catering – enquiry" : "Catering – zapytanie";
  const body = (
    english
      ? [
          "Full name:",
          "Phone number:",
          "Date and time:",
          "Number of people:",
          "Occasion:",
          "Delivery address (or: pickup):",
          "Format (boxes / platters / taco bar / breakfast):",
          "Diets and allergies:",
          "Short description:",
        ]
      : [
          "Imię i nazwisko:",
          "Telefon kontaktowy:",
          "Data i godzina:",
          "Liczba osób:",
          "Okazja:",
          "Adres dostawy (albo: odbiór osobisty):",
          "Forma (boxy / tace / taco bar / śniadanie):",
          "Diety i alergie:",
          "Krótki opis:",
        ]
  ).join("\n");

  const href =
    "mailto:losgorditos.pl@gmail.com?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);

  document.querySelectorAll("[data-catering-enquiry]").forEach((link) => {
    link.href = href;
    link.addEventListener("click", () => {
      if (typeof window.gtag !== "function") return;
      // GA4 event names allow letters, numbers, and underscores only.
      window.gtag("event", "catering_enquiry", {
        transport_type: "beacon",
      });
    });
  });
})();
