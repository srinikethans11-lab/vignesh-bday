let viewedLetter = false;
let viewedCar = false;

function goToScreen(screenNumber) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(`screen-${screenNumber}`).classList.add('active');
}

function startPetalShower() {
    const rainContainer = document.getElementById('rain-container');
    rainContainer.innerHTML = ''; 

    for (let i = 0; i < 75; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        const rand = Math.random();
        if (rand > 0.66) petal.classList.add('light');
        else if (rand > 0.33) petal.classList.add('dark');
        const size = 6 + Math.random() * 8; 
        petal.style.left = `${Math.random() * 100}%`;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`; 
        petal.style.animationDuration = `${4 + Math.random() * 5}s`; 
        petal.style.animationDelay = `${Math.random() * 5}s`; 
        rainContainer.appendChild(petal);
    }
}

window.onload = startPetalShower;

function blowCandleAndCelebrate() {
    document.getElementById('cake-lit-svg').style.display = 'none';
    document.getElementById('cake-unlit-svg').style.display = 'block';
    const blowBtn = document.getElementById('blow-btn');
    blowBtn.disabled = true;
    blowBtn.style.opacity = '0.6';
    blowBtn.innerText = 'MAKING A WISH... ✨';
    const duration = 3 * 1000;
    const end = Date.now() + duration;
    (function frame() {
        confetti({ particleCount: 5, angle: 60, spread: 65, origin: { x: 0 }, colors: ['#ffccd5', '#ffffff', '#ff4d6d', '#ff8fa3'] });
        confetti({ particleCount: 5, angle: 120, spread: 65, origin: { x: 1 }, colors: ['#ffccd5', '#ffffff', '#ff4d6d', '#ff8fa3'] });
        if (Date.now() < end) requestAnimationFrame(frame);
    }());
    setTimeout(() => {
        blowBtn.disabled = false;
        blowBtn.style.opacity = '1';
        blowBtn.innerText = 'CLICK TO BLOW';
        document.getElementById('cake-lit-svg').style.display = 'block';
        document.getElementById('cake-unlit-svg').style.display = 'none';
        goToScreen(2);
    }, 3000);
}

function startCinematicSadness() {
    document.getElementById('blob-happy-svg').style.display = 'none';
    document.getElementById('blob-crying-svg').style.display = 'block';
    const rainContainer = document.getElementById('rain-container');
    rainContainer.classList.add('sad-mode');
    rainContainer.innerHTML = ''; 
    for (let i = 0; i < 50; i++) {
        const drop = document.createElement('div');
        drop.classList.add('raindrop');
        drop.style.left = `${Math.random() * 100}%`;
        drop.style.top = `${Math.random() * -50}px`;
        drop.style.animationDuration = `${0.5 + Math.random() * 0.5}s`;
        drop.style.animationDelay = `${Math.random() * 0.3}s`;
        rainContainer.appendChild(drop);
    }
}

function stopCinematicSadness() {
    document.getElementById('blob-happy-svg').style.display = 'block';
    document.getElementById('blob-crying-svg').style.display = 'none';
    const rainContainer = document.getElementById('rain-container');
    rainContainer.classList.remove('sad-mode');
    startPetalShower();
}

function chooseEnvelope() {
    goToScreen(4);
}

function openTheLetter() {
    viewedLetter = true;
    document.getElementById('gift-letter-card').style.opacity = '0.6';
    document.getElementById('gift-letter-card').style.borderColor = '#ff8fa3';

    const letterContent = document.getElementById('long-letter-content');
    letterContent.innerHTML = `HAPPIESTTTT BIRTHDAYYYYY VIGNESH!!! 🔥🎉<br><br>

    Bro, first of all, huge W for making it through another year without losing your mind (mostly 😂). Honestly, having a friend like you around makes everything way more fun. From the dumbest jokes to all the random conversations, you're easily one of the realest ones out there. 🤝<br><br>

    I hope this year brings you nothing but pure wins, good vibes, crazy memories, and zero stress. Whether it's crushing your goals, pulling off wild side quests, or just chilling and laughing till our stomachs hurt, I hope every single day treats you like a legend. 🏆<br><br>

    Stay the exact same chaotic, loyal, hilarious bro you've always been. Don't forget to take it easy today, celebrate big, and enjoy every second of it. Here's to many more years of brotherhood and nonstop W's! 💯<br><br>

    Happy birthday once again, my nga! Let's get it! 🚀🔥`;
    
    goToScreen(5);
}

function goBackFromLetter() {
    if (viewedLetter && viewedCar) {
        triggerFinalScreen();
    } else {
        goToScreen(3);
    }
}

function openCarScene() {
    viewedCar = true;
    document.getElementById('gift-car-card').style.opacity = '0.6';
    document.getElementById('gift-car-card').style.borderColor = '#ff8fa3';

    goToScreen(6);

    confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ffccd5', '#ffffff', '#ff4d6d', '#ff8fa3']
    });
}

function closeCarScene() {
    if (viewedLetter && viewedCar) {
        triggerFinalScreen();
    } else {
        goToScreen(3);
    }
}

function triggerFinalScreen() {
    goToScreen(7);

    confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#ffccd5', '#ffffff', '#ff4d6d', '#ff8fa3', '#800f2f']
    });
}

function resetExperience() {
    viewedLetter = false;
    viewedCar = false;
    document.getElementById('gift-letter-card').style.opacity = '1';
    document.getElementById('gift-letter-card').style.borderColor = 'rgba(255, 204, 213, 0.2)';
    document.getElementById('gift-car-card').style.opacity = '1';
    document.getElementById('gift-car-card').style.borderColor = 'rgba(255, 204, 213, 0.2)';
    goToScreen(1);
}