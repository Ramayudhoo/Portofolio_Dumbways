const swiper = new Swiper(".techSwiper", {
  slidesPerView: "auto",
  spaceBetween: 30,
  loop: true,

  speed: 4000, // makin besar = makin halus

  autoplay: {
    delay: 0,
    disableOnInteraction: false,
  },

  freeMode: true,
  freeModeMomentum: false,
});
