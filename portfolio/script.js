// Typewriter Animation (smooth and slower)
const text = document.querySelector('.typewriter');
const words = ["Frontend Developer", "UI Designer", "Web Enthusiast"];
let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  // typing or deleting letters
  if (isDeleting) {
    text.textContent = currentWord.substring(0, letterIndex--);
  } else {
    text.textContent = currentWord.substring(0, letterIndex++);
  }

  // Adjust typing speed
  let typingSpeed = isDeleting ? 150 : 250; // slower typing & deleting speed

  // Pause at full word
  if (!isDeleting && letterIndex === currentWord.length) {
    typingSpeed = 1500; // wait before deleting
    isDeleting = true;
  }
  // Move to next word
  else if (isDeleting && letterIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typingSpeed = 700; // pause before typing new word
  }

  setTimeout(typeEffect, typingSpeed);
}

typeEffect();
