const cartCount = document.querySelector("#cartCount");
const toast = document.querySelector(".toast");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
let count = 0;

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    cartCount.textContent = String(count);
    toast.textContent = `${button.dataset.name} 已加入購物籃`;
    toast.classList.add("show");
    window.clearTimeout(window.toastTimer);
    window.toastTimer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 1800);
  });
});

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
