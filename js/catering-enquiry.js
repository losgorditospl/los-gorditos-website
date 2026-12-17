(() => {
  const subject = "Catering – zapytanie";
  const body = [
    "Imię i nazwisko:",
    "Telefon kontaktowy:",
    "Data i godzina:",
    "Liczba osób:",
    "Okazja:",
    "Adres dostawy (albo: odbiór osobisty):",
    "Forma (boxy / tace / taco bar / śniadanie):",
    "Diety i alergie:",
    "Krótki opis:",
  ].join("\n");

  const href =
    "mailto:losgorditos.pl@gmail.com?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);

  document.querySelectorAll("[data-catering-enquiry]").forEach((link) => {
    link.href = href;
  });
})();
