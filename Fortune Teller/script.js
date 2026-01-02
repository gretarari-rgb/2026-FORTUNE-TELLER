// fortunes
const fortunes = [
    "You will be wealthier than ever before",
    "You will have a very happy addition to your family",
    "A huge opportunity will come. It will be hard but you should go for it",
    "You will make a lasting friendship",
    "This year will be very hard. But it will lead to the most amazing next 5 years of your life"
];

// grab elements
const cookie = document.getElementById('fortune-cookie1');
const resetBtn = document.getElementById('resetBtn');

let stage = 0; // 0: unopened, 1: broken, 2: paper out, 3: unfolded fortune

// sounds
const breakSound = new Audio('cookie-break.mp3'); // sound when cookie breaks
const zoomSound = new Audio('scroll-zoom.mp3');   // sound when paper appears
const unfoldSound = new Audio('scroll-unfold.mp3'); // sound when paper unfolds

cookie.addEventListener('click', () => {
    if(stage === 0){
        // break cookie
        cookie.src = 'fortune-cookie-broken.png'; // broken cookie image
        cookie.style.transform = 'scale(1.1)';
        breakSound.play();
        stage = 1;
    }
    else if(stage === 1){
        // show scroll/paper
        cookie.src = 'fortune-cookie-paper.png'; // paper visible
        cookie.classList.add('scroll-in');
        zoomSound.play();
        stage = 2;
    }
    else if(stage === 2){
        // show fortune
        const randomIndex = Math.floor(Math.random() * fortunes.length);

        // create text element
        const fortuneText = document.createElement('p');
        fortuneText.textContent = fortunes[randomIndex];
        fortuneText.id = 'fortuneText';
        cookie.parentNode.appendChild(fortuneText);

        // show text after scroll-in animation
        setTimeout(() => {
            fortuneText.style.display = 'block';
        }, 500);

        // show reset button
        resetBtn.style.display = 'inline-block';
        stage = 3;
    }
});

resetBtn.addEventListener('click', () => {
    cookie.src = 'fortune-cookie1.png';
    cookie.style.transform = 'scale(1)';
    cookie.classList.remove('scroll-in', 'unfold');
    stage = 0;

    // remove fortune text
    const oldText = document.getElementById('fortuneText');
    if(oldText) oldText.remove();

    resetBtn.style.display = 'none';
});
