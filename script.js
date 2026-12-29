
document.addEventListener("DOMContentLoaded", () => {
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");
  const header = document.getElementById("siteHeader");
  const toTop = document.getElementById("toTop");
  const discordBtn = document.getElementById("discordBtn");
  const flash = document.getElementById("flash");

  // MOBILE MENU
  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // HEADER AND BACK TO TOP
  function handleScroll() {
    const scrolled = window.scrollY > 40;

    if (header) header.classList.toggle("scrolled", scrolled);
    if (toTop) toTop.classList.toggle("show", window.scrollY > 400);
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // REVEAL ANIMATIONS
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("in"));
  }

  // FAQ ACCORDION
  document.querySelectorAll(".faq-q").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      if (!item) return;

      const isOpen = item.classList.contains("open");

      document.querySelectorAll(".faq-item.open").forEach(openItem => {
        openItem.classList.remove("open");
        const openButton = openItem.querySelector(".faq-q");
        if (openButton) openButton.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        button.setAttribute("aria-expanded", "true");
      } else {
        button.setAttribute("aria-expanded", "false");
      }
    });
  });

  // DISCORD COMING SOON MESSAGE
  if (discordBtn) {
    discordBtn.addEventListener("click", () => {
      let toast = document.querySelector(".toast");

      if (!toast) {
        toast = document.createElement("div");
        toast.className = "toast";
        document.body.appendChild(toast);
      }

      toast.textContent = "Discord community coming soon!";
      toast.classList.add("show");

      setTimeout(() => toast.classList.remove("show"), 3000);
    });
  }

  // OCCASIONAL LIGHTNING FLASH
  if (flash && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      if (Math.random() < 0.35) {
        flash.classList.add("on");
        setTimeout(() => flash.classList.remove("on"), 900);
      }
    }, 12000);
  }
});
