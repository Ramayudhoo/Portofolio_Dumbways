// animations.js
const faders = document.querySelectorAll(".fade-in-section");

const appearOptions = {
  threshold: 0.1,
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("opacity-100", "translate-y-0");
    entry.target.classList.remove("opacity-0", "translate-y-4");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach((fader) => {
  fader.classList.add(
    "opacity-0",
    "translate-y-4",
    "transition-all",
    "duration-1000"
  );
  appearOnScroll.observe(fader);
});
