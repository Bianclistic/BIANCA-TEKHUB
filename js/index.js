const burger = document.querySelector(".burger");
const navBar = document.querySelector(".nav-bar");

burger.addEventListener("click", function () {
  burger.classList.toggle("close");
  navBar.classList.toggle("active");
});
