document.addEventListener("DOMContentLoaded", () => {
  const slideshow = document.querySelector('.slideshow');
  const slides = document.querySelectorAll('.slideshow img');
  let currentIndex = 0;

  setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    slideshow.style.transform = `translateX(-${currentIndex * 100}%)`;
  }, 4000); // ganti tiap 4 detik
});
