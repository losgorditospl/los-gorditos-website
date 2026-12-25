(() => {
  const send = (name) => {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", name, {
      transport_type: "beacon",
    });
  };

  const menu = document.getElementById("menu");
  if (menu && "IntersectionObserver" in window) {
    let menuVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !menuVisible) {
          menuVisible = true;
          send("menu_view");
        } else if (!entry.isIntersecting) {
          menuVisible = false;
        }
      },
      { threshold: 0 }
    );
    observer.observe(menu);
  }

  document.querySelectorAll('a[href$=".pdf"]').forEach((link) => {
    link.addEventListener("click", () => {
      send("menu_pdf_view");
    });
  });
})();
