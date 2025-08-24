let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

function showSlides() {
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = slides.length; // stay on last slide
  }
  slides[slideIndex - 1].style.display = "block";

  if (slideIndex < slides.length) {
    setTimeout(showSlides, 4000); // Change every 4 seconds
  }
}

showSlides();
