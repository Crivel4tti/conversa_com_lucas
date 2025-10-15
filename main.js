import { scenes } from './gameData.js';
import { audioManager } from './audio.js';
import confetti from 'canvas-confetti';

const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const endScreen = document.getElementById('end-screen');
const startButton = document.getElementById('start-button');
const restartButton = document.getElementById('restart-button');

const lucasExpression = document.getElementById('lucas-expression');
const dialogueText = document.getElementById('dialogue-text');
const optionsBox = document.getElementById('options-box');

const endTitle = document.getElementById('end-title');
const endMessage = document.getElementById('end-message');
const finalReflection = document.getElementById('final-reflection');
const scoreDisplay = document.getElementById('score-display');
const gameContainer = document.getElementById('game-container');


let currentSceneIndex = 0;
let score = 0;

function speakLucas(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'pt-BR';
        utterance.pitch = 1; // tom natural
        utterance.rate = 1;  // velocidade normal
        utterance.volume = 1; // volume máximo

        const voices = speechSynthesis.getVoices();
        const brazilianVoice = voices.find(voice =>
            voice.lang === 'pt-BR' && 
            (voice.name.toLowerCase().includes('google') || voice.name.toLowerCase().includes('brazil'))
        );
        
        if (brazilianVoice) {
            utterance.voice = brazilianVoice;
        } else {
            console.warn("Nenhuma voz em português do Brasil encontrada.");
        }

        window.speechSynthesis.speak(utterance);
    } else {
        console.warn("Web Speech API não suportada neste navegador.");
    }
}

function startGame() {
    startScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    endScreen.classList.add('hidden');
    currentSceneIndex = 0;
    score = 0;
    updateMoodVisuals();
    audioManager.startMusic();
    showScene(scenes[currentSceneIndex]);
}

function showScene(scene) {
    lucasExpression.style.opacity = '0';
    lucasExpression.style.transform = 'scale(0.95)';

    setTimeout(() => {
        lucasExpression.src = scene.image;
        lucasExpression.style.opacity = '1';
        lucasExpression.style.transform = 'scale(1)';

        dialogueText.textContent = scene.lucas_dialogue;
         speakLucas(scene.lucas_dialogue);

        optionsBox.innerHTML = '';
    
        scene.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option.text;
            button.className = 'option-button';
            button.onclick = () => selectOption(option);
            optionsBox.appendChild(button);
        });
    }, 500);
}

function selectOption(option) {
    score += option.score;
    currentSceneIndex++;

    // Disable buttons after selection
    const buttons = optionsBox.querySelectorAll('.option-button');
    buttons.forEach(button => button.disabled = true);
    
    updateMoodVisuals();
    audioManager.updateMusic(score);

    setTimeout(() => {
        if (currentSceneIndex < scenes.length) {
            showScene(scenes[currentSceneIndex]);
        } else {
            endGame();
        }
    }, 1000);
}

function updateMoodVisuals() {
    gameContainer.classList.remove('mood-positive', 'mood-negative');
    if (score >= 4) { // Um pouco positivo
        gameContainer.classList.add('mood-positive');
    } else if (score <= -2) { // Um pouco negativo
        gameContainer.classList.add('mood-negative');
    }
}

function endGame() {
    gameScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');
    audioManager.stopMusic();

    let result;
    if (score >= 12) {
        result = {
            title: "🟢 Final Positivo",
            message: "Lucas marca consulta com terapeuta, fala com a mãe sobre o que sente e começa a organizar sua rotina. Ele agradece seu apoio e expressa esperança.",
            reflection: "Escutar com empatia é o primeiro passo no caminho da mudança. Você foi importante para Lucas — e pode ser para alguém na vida real também."
        };
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
        audioManager.playSound('positive_end.mp3');
    } else if (score >= 6) {
        result = {
            title: "🟡 Final Neutro",
            message: "Lucas permanece na defensiva, sem aceitar ajuda profissional, mas deixa aberta a possibilidade de continuar conversando com você futuramente.",
            reflection: "Nem sempre conseguimos ajudar como gostaríamos, mas sua escuta plantou uma semente de transformação."
        };
         audioManager.playSound('neutral_end.mp3');
    } else {
        result = {
            title: "🔴 Final Negativo",
            message: "As respostas escolhidas geram afastamento. Lucas evita novos contatos e o jogo termina com uma mensagem de reflexão.",
            reflection: "Nossas palavras têm poder. Escuta, acolhimento e empatia são chaves essenciais no cuidado ao outro."
        };
         audioManager.playSound('negative_end.mp3');
    }

    endTitle.textContent = result.title;
    endMessage.textContent = result.message;
    finalReflection.textContent = result.reflection + " Escutar é um ato terapêutico. Seja ponte para alguém que está sofrendo.";
    scoreDisplay.textContent = `Pontuação final: ${score}`;
}


startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);

