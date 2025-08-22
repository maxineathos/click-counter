let counter = 0;

let clickCount = document.getElementById('click-count');
let clickButton = document.getElementById('click-button');

let clickSound = new Audio('./assets/sounds/click_sound_effect.mp3');

function addClicks() {

    counter++;

    clickSound.currentTime = 0;
    clickSound.play();

    if (counter === 1) {
    clickCount.innerHTML = `You clicked <span class="count first">${counter}</span> time. First step! 🏁`;
    }
    else if (counter >= 2 && counter <= 4) {
    clickCount.innerHTML = `You clicked <span class="count warm">${counter}</span> times. <span class="count">Warming up 🔥</span>`;
    }
    else if (counter >= 5 && counter <= 9) {
    clickCount.innerHTML = `You clicked <span class="count master">${counter}</span> times. <span class="count">Click master in the making ⚡</span>`;
    }
    else {
    clickCount.innerHTML = `You clicked <span class="count unstoppable">${counter}</span> times. <span class="count">Unstoppable! 🚀</span>`;
    }

};

function resetClicks() {
    window.location.reload(true);
}

clickButton.addEventListener("click", addClicks);