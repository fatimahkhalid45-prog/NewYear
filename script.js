
const musicBtn = document.getElementById("musicBtn");
const wishBtn = document.getElementById("wishBtn");
const wishMessage = document.getElementById("wishMessage");

let audioContext = null;
let musicPlaying = false;
let musicTimer = null;
let noteIndex = 0;

// Soft dreamy melody
const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.00, 698.46,
    523.25, 659.25, 783.99, 1046.50,
    880.00, 783.99, 659.25, 523.25
];

// Play one soft piano-like note
function playNote(frequency) {

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.001, audioContext.currentTime);

    gain.gain.exponentialRampToValueAtTime(
        0.045,
        audioContext.currentTime + 0.08
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 1.7
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 1.8);
}

// Start music
async function startMusic() {

    try {

        if (!audioContext) {
            audioContext = new (
                window.AudioContext || window.webkitAudioContext
            )();
        }

        await audioContext.resume();

        if (audioContext.state !== "running") {
            return;
        }

        musicPlaying = true;
        musicBtn.textContent = "⏸ Stop Music";

        playNote(melody[noteIndex]);

        musicTimer = setInterval(() => {

            if (!musicPlaying) return;

            noteIndex = (noteIndex + 1) % melody.length;

            playNote(melody[noteIndex]);

        }, 650);

    } catch (error) {

        console.log("Music could not start:", error);

        musicPlaying = false;
        musicBtn.textContent = "♫ Play Music";
    }
}

// Stop music
function stopMusic() {

    clearInterval(musicTimer);

    musicPlaying = false;

    musicBtn.textContent = "♫ Play Music";
}

// Music button
musicBtn.addEventListener("click", () => {

    if (musicPlaying) {
        stopMusic();
    } else {
        startMusic();
    }

});

// Show wish only after clicking
wishBtn.addEventListener("click", () => {

    wishMessage.classList.remove("hidden");
    wishMessage.classList.add("show");

    wishBtn.style.display = "none";

    wishMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
