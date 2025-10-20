const openCardBtn = document.getElementById('open-card-btn');
const card = document.getElementById('card');
const rose = document.querySelector('.rose');
const textContainer = document.querySelector('.text-container');
const fallingPetalsContainer = document.getElementById('falling-petals');

const numPetals = 80;
const numFallingPetals = 20;

openCardBtn.addEventListener('click', () => {
  openCardBtn.style.display = 'none';
  card.classList.remove('hidden');
  createBloomingRose();
  createFallingPetals();
});

function createBloomingRose() {
  rose.innerHTML = ''; // Clear previous rose
  for (let i = 0; i < numPetals; i++) {
    setTimeout(() => {
      const petal = document.createElement('div');
      petal.classList.add('petal');
      const rotation = i * (360 / numPetals);
      const x = Math.sin(i * 0.4) * 20;
      const y = Math.cos(i * 0.4) * 20;
      const rz = Math.random() * 45 - 22.5;

      petal.style.setProperty('--r', `${rotation}deg`);
      petal.style.setProperty('--x', `${x}px`);
      petal.style.setProperty('--y', `${y}px`);
      petal.style.setProperty('--rz', `${rz}deg`);

      petal.style.animationDelay = `${i * 0.05}s`;
      rose.appendChild(petal);
    }, 100);
  }

  setTimeout(() => {
    textContainer.style.opacity = '1';
    textContainer.style.transition = 'opacity 2s';
  }, 2000); 
}

function createFallingPetals() {
    for (let i = 0; i < numFallingPetals; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.animationDuration = `${8 + Math.random() * 7}s`; 
        petal.style.animationDelay = `${Math.random() * 10}s`; 
        petal.style.opacity = Math.random() * 0.5 + 0.3; 
        fallingPetalsContainer.appendChild(petal);
    }
}
