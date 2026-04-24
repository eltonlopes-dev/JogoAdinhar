let secretNumber;
let attempts;
let guessedNumbers = []; // Array para guardar os chutes

function resetGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    guessedNumbers = []; // Limpa o histórico
    
    document.getElementById('attempts').innerText = attempts;
    document.getElementById('historyList').innerHTML = ""; // Limpa a tela
    
    const feedback = document.getElementById('feedback');
    feedback.innerText = "Tente adivinhar!";
    feedback.style.color = "var(--primary)";
    document.getElementById('userGuess').value = "";
    document.getElementById('btnGuess').disabled = false;
    document.getElementById('btnGuess').innerText = "PALPITAR";
}

function checkGuess() {
    const guessInput = document.getElementById('userGuess');
    const feedback = document.getElementById('feedback');
    const historyList = document.getElementById('historyList');
    const guess = parseInt(guessInput.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        feedback.innerText = "Use números de 1 a 100!";
        return;
    }

    // Verifica se o número já foi chutado para não repetir
    if (guessedNumbers.includes(guess)) {
        feedback.innerText = "Você já tentou o " + guess + "!";
        guessInput.value = "";
        return;
    }

    // Adiciona ao histórico e atualiza a tela
    guessedNumbers.push(guess);
    renderHistory();

    attempts++;
    document.getElementById('attempts').innerText = attempts;

    if (guess === secretNumber) {
        feedback.innerText = `🏆 Brilhante! Era o ${secretNumber}!`;
        feedback.style.color = "#4ef037";
        document.getElementById('btnGuess').disabled = true;
        document.getElementById('btnGuess').innerText = "ACERTOU!";
    } else {
        feedback.style.color = "var(--accent)";
        feedback.innerText = guess < secretNumber ? "MAIOR que " + guess + "!" : "MENOR que " + guess + "!";
    }

    guessInput.value = "";
    guessInput.focus();
}

function renderHistory() {
    const historyList = document.getElementById('historyList');
    // Pegamos o último chute adicionado
    const latestGuess = guessedNumbers[guessedNumbers.length - 1];
    
    // Criamos um novo elemento visual para o chute
    const span = document.createElement('span');
    span.className = 'guess-tag';
    span.innerText = latestGuess;
    
    historyList.appendChild(span);
    
    // Auto-scroll para o final do histórico no mobile
    historyList.scrollTop = historyList.scrollHeight;
}

// Evento de Enter
document.getElementById('userGuess').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkGuess();
});

window.onload = resetGame;