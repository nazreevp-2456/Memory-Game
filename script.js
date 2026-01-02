const emojis = ["🐶", "🐱", "🐸", "🐼", "🦁", "🐵", "🐷", "🐰"];
const cards = [...emojis, ...emojis];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

cards.sort(() => 0.5 - Math.random());

const gameBoard = document.getElementById("gameBoard");

cards.forEach(emoji => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = "❓";

    card.addEventListener("click", () => {
        if (lockBoard || card.classList.contains("matched") || card === firstCard) return;

        card.innerHTML = emoji;
        card.classList.add("flipped");

        if (!firstCard) {
            firstCard = card;
        } else {
            secondCard = card;
            lockBoard = true;

            if (firstCard.innerHTML === secondCard.innerHTML) {
                firstCard.classList.add("matched");
                secondCard.classList.add("matched");
                matchedPairs++;

                resetCards();

                if (matchedPairs === emojis.length) {
                    setTimeout(() => {
                        alert("🎉 Congratulations! You won the game!");
                    }, 300);
                }
            } else {
                setTimeout(() => {
                    firstCard.innerHTML = "❓";
                    secondCard.innerHTML = "❓";
                    firstCard.classList.remove("flipped");
                    secondCard.classList.remove("flipped");
                    resetCards();
                }, 800);
            }
        }
    });

    gameBoard.appendChild(card);
});

function resetCards() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}
