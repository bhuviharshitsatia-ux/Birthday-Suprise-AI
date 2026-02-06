function startAnalysis() {
    const name = document.getElementById("nameInput").value;
    if (name === "") {
        alert("Please enter a name 🤖");
        return;
    }

    // Play music (safe after click)
    document.getElementById("bgMusic").play();

    // Show analysis
    document.getElementById("analysisBox").style.display = "block";
    document.getElementById("resultBox").style.display = "none";

    const analysisText = document.getElementById("analysisText");
    const progressBar = document.getElementById("progressBar");

    let progress = 0;
    const messages = [
        "Scanning kindness levels...",
        "Calculating coolness...",
        "Checking birthday vibes...",
        "67% Done...",
        "Measuring awesomeness...",
        "Finalizing results..."
    ];

    let msgIndex = 0;
    analysisText.textContent = messages[msgIndex];
    progressBar.style.width = "0%";

    const interval = setInterval(() => {
        progress += 20;
        progressBar.style.width = progress + "%";

        msgIndex++;
        if (messages[msgIndex]) {
            analysisText.textContent = messages[msgIndex];
        }

        if (progress >= 100) {
            clearInterval(interval);
            showResult(name);
        }
    }, 1000);
}

function showResult(name) {
    document.getElementById("analysisBox").style.display = "none";
    launchConfetti();

    const resultBox = document.getElementById("resultBox");
    const resultText = document.getElementById("resultText");

    const message =
`Name: ${name}

Kindness Level: 101% 💖
Coolness: Infinite (slay) 😉
Friendship Value: Priceless 💎
Birthday Status: Mythical lvl 67 🎉

Have the best birthday ever!!!!!!!
– Made by Abby`;

    resultText.textContent = "";
    resultBox.style.display = "block";

    let i = 0;
    const typing = setInterval(() => {
        let char = message[i];

        // Force visible spaces
        if (char === " ") {
            resultText.textContent += "\u00A0";
        } else {
            resultText.textContent += char;
        }

        i++;
        if (i === message.length) {
            clearInterval(typing);
        }
    }, 35);
}

function launchConfetti() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.background =
            `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 4000);
    }
}



