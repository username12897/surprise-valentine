const btnNon = document.getElementById('btn-non');
const btnOui = document.getElementById('btn-oui');
const question = document.getElementById('question');
const gif = document.getElementById('valentine-gif');

// Fonction pour faire fuir le bouton Non
const moveButton = () => {
    const maxX = window.innerWidth - btnNon.offsetWidth - 30;
    const maxY = window.innerHeight - btnNon.offsetHeight - 30;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    btnNon.style.position = 'fixed';
    btnNon.style.left = `${randomX}px`;
    btnNon.style.top = `${randomY}px`;
};

btnNon.addEventListener('mouseenter', moveButton);

// Action quand on clique sur OUI
btnOui.addEventListener('click', () => {
    // 1. On change le texte de la question
    question.innerHTML = "Je savais que tu voudrais bien ! ❤️";
    question.style.fontSize = "2rem";

    // 2. On affiche le GIF (Ligne ultra importante)
    if (gif) {
        gif.style.display = "block";
    }

    // 3. On cache les deux boutons pour laisser la place
    btnNon.style.display = 'none';
    btnOui.style.display = 'none';
    
    // 4. On lance la pluie de cœurs
    setInterval(createHeart, 150);
});

function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.className = 'heart-rain';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}