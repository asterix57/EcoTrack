// ===============================
// EcoTrack Homepage Script
// ===============================

// Eco Quotes

const quotes = [

    "The Earth is what we all have in common. 🌎",

    "Small steps today create a greener tomorrow. 🌱",

    "Reduce. Reuse. Recycle. Repeat. ♻️",

    "Every eco-friendly choice matters. 💚",

    "Nature doesn't need us. We need nature. 🌳",

    "The best time to plant a tree was 20 years ago. The second best time is today. 🌿",

    "Be part of the solution, not the pollution. 🌍",

    "A little progress each day adds up to big results."

];

// Change quote every 5 seconds

const quote = document.getElementById("quote");

let current = 0;

function changeQuote(){

    current++;

    if(current >= quotes.length){

        current = 0;

    }

    quote.textContent = quotes[current];

}

setInterval(changeQuote,5000);