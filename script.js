const openBtn = document.querySelector(".open-menu");
const closeBtn = document.querySelector(".close-menu");
const hiddenMobNav = document.querySelector(".hidden-mob-nav");

openBtn.addEventListener("click", () => {
  hiddenMobNav.classList.toggle("show-mob-nav");
});

closeBtn.addEventListener("click", () => {
  hiddenMobNav.classList.toggle("show-mob-nav");
});
