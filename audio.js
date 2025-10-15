const createAudioContext = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
        return new AudioContext();
    }
    console.warn("Web Audio API is not supported in this browser");
    return null;
};

const audioContext = createAudioContext();
let musicSource = null;
let musicBuffer = null;
let gainNode = null;
let pannerNode = null;
let isMusicPlaying = false;

const loadSound = async (url) => {
    if (!audioContext) return null;
    try {
        const response = await fetch(url);
        const arrayBuffer = await response.arrayBuffer();
        return await audioContext.decodeAudioData(arrayBuffer);
    } catch (error) {
        console.error(`Error loading sound: ${url}`, error);
        return null;
    }
};

const playSound = async (url) => {
    if (!audioContext) return;
    const buffer = await loadSound(url);
    if (buffer) {
        const source = audioContext.createBufferSource();
        source.buffer = buffer;
        source.connect(audioContext.destination);
        source.start(0);
    }
};

const startMusic = async () => {
    if (!audioContext || isMusicPlaying) return;
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
    
    if (!musicBuffer) {
        musicBuffer = await loadSound('background_music.mp3');
    }

    if (musicBuffer && !isMusicPlaying) {
        musicSource = audioContext.createBufferSource();
        musicSource.buffer = musicBuffer;
        musicSource.loop = true;

        gainNode = audioContext.createGain();
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 2); // Fade in

        pannerNode = audioContext.createStereoPanner();

        musicSource.connect(pannerNode).connect(gainNode).connect(audioContext.destination);
        musicSource.start(0);
        isMusicPlaying = true;
    }
};

const stopMusic = () => {
    if (!audioContext || !isMusicPlaying || !gainNode) return;
    gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 1.5);
    setTimeout(() => {
        musicSource?.stop();
        isMusicPlaying = false;
        musicSource = null;
    }, 1500);
};

const updateMusic = (score) => {
    if (!audioContext || !isMusicPlaying || !pannerNode) return;
    
    // Pan based on score. More negative = left, more positive = right
    const maxScore = 20; // max possible score
    const panValue = Math.max(-1, Math.min(1, score / (maxScore / 2)));
    pannerNode.pan.linearRampToValueAtTime(panValue, audioContext.currentTime + 1);

    // Adjust playback rate slightly for mood
    // A score of 0 gives a playback rate of 1.
    const rateAdjustment = score * 0.005; 
    const newRate = 1.0 + rateAdjustment;
    musicSource.playbackRate.linearRampToValueAtTime(Math.max(0.9, Math.min(1.1, newRate)), audioContext.currentTime + 1);
};


export const audioManager = {
    startMusic,
    stopMusic,
    updateMusic,
    playSound
};

