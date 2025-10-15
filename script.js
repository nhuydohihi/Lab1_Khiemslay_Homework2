// Click and Key event listeners
const buttons = document.querySelectorAll('.drum');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.id;
    makeSound(key);
    buttonAnimation(key);
  });
});

// Use keydown for broader browser support; normalize to lowercase
document.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  makeSound(k);
  buttonAnimation(k);
});

function makeSound(key) {
  switch (key) {
    case 'w':
      new Audio('sounds/tom-1.wav').play();
      break;
    case 'a':
      new Audio('sounds/tom-2.wav').play();
      break;
    case 's':
      new Audio('sounds/tom-3.wav').play();
      break;
    case 'd':
      new Audio('sounds/tom-4.wav').play();
      break;
    case 'j':
      new Audio('sounds/snare.wav').play();
      break;
    case 'k':
      new Audio('sounds/crash.wav').play();
      break;
    case 'l':
      new Audio('sounds/kick-bass.wav').play();
      break;
    default:
      // not mapped
  }
}

function buttonAnimation(currentKey) {
  const activeButton = document.getElementById(currentKey);
  if (!activeButton) return;
  activeButton.classList.add('pressed');
  setTimeout(() => activeButton.classList.remove('pressed'), 120);
}
