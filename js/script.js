const btnToggler = document.querySelector(".navbar-toggler");

btnToggler.addEventListener("click", () => {
  btnToggler.classList.toggle("animate");
});

const workoutSwiper = new Swiper(".workout-swiper", {
  slidesPerView: 1,
  loop: true,
  breakpoints: {
    1500: {
      slidesPerView: 3,
    },
    992: {
      slidesPerView: 2,
    },
  },
});

luxy.init({
  wrapper: "#luxy",
  targets: ".luxy-el",
  wrapperSpeed: 0.08,
});
