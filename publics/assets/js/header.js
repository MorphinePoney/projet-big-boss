const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  menuBtn.addEventListener("click", () => {
    if (mobileMenu.classList.contains("hidden")) {
      mobileMenu.classList.remove("hidden")
      setTimeout(() => {
        mobileMenu.classList.remove("opacity-0", "-translate-y-5")
        mobileMenu.classList.add("opacity-100", "translate-y-0")
      }, 10);
    } else {
      mobileMenu.classList.remove("opacity-100", "translate-y-0")
      mobileMenu.classList.add("opacity-0", "-translate-y-5")
      setTimeout(() => {
        mobileMenu.classList.add("hidden")
      }, 300);
    }
  });