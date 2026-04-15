// Flashcards data
const flashcards = [
    {
        question: "What is the capital of France?",
        answer: "Paris"
    },
    {
        question: "2 + 2 = ?",
        answer: "4"
    },
    {
        question: "Who discovered gravity?",
        answer: "Isaac Newton"
    }
];

// Variables
let currentIndex = 0;
let showingAnswer = false;

// Get element
const cardText = document.getElementById("card-text");

// Show card
function showCard() {
    if (showingAnswer) {
        cardText.textContent = flashcards[currentIndex].answer;
    } else {
        cardText.textContent = flashcards[currentIndex].question;
    }
}

// Show answer
function showAnswer() {
    showingAnswer = true;
    showCard();
}

// Next card
function nextCard() {
    currentIndex = (currentIndex + 1) % flashcards.length;
    showingAnswer = false;
    showCard();
}

// Initialize first card
showCard();

// Optional: Logo click event
const logo = document.getElementById("logo");

if (logo) {
    logo.addEventListener("click", () => {
        alert("Welcome to AtomFlash 🚀");
    });
}
