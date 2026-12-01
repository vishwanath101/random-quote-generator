
const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Great things never come from comfort zones.",
        author: "Unknown"
    },
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier"
    },
    {
        text: "Your only limit is your mind.",
        author: "Unknown"
    }
];

function generateQuote() {

    const randomIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerText =
        quotes[randomIndex].text;

    document.getElementById("author").innerText =
        "- " + quotes[randomIndex].author;
}
