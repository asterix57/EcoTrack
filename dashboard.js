const log = loadData("todayLog");

const xp = getXP();

document.getElementById("level").innerHTML = getLevel(xp);

if (log) {

    document.getElementById("todayCarbon").innerHTML =
        log.carbon + " kg";

    let score = Math.max(0, 100 - Math.round(log.carbon * 4));

    document.getElementById("ecoScore").innerHTML = score;

    const tips = document.getElementById("tip");

    if (log.food === "Beef") {

        tips.innerHTML =
            "🥩 Try replacing beef with vegetarian meals.";

    }

    else if (log.transport === "PetrolCar") {

        tips.innerHTML =
            "🚲 Walking or cycling can greatly reduce emissions.";

    }

    else {

        tips.innerHTML =
            "🎉 Great work! Keep making eco-friendly choices.";

    }

}


const history = loadData("history") || [];

const labels = history.map(item => item.date);

const data = history.map(item => item.carbon);

new Chart(document.getElementById("carbonChart"), {

    type: "line",

    data: {

        labels,

        datasets: [{

            label: "Carbon Footprint",

            data,

            fill: true,

            tension: 0.4

        }]

    }

});
const facts=[

"🌳 One tree absorbs around 22kg of CO₂ each year.",

"💡 LED bulbs use up to 75% less electricity.",

"🚲 Cycling creates almost zero emissions.",

"♻️ Recycling aluminium saves around 95% of the energy needed to make new aluminium.",

"🚿 Cutting your shower by 2 minutes can save litres of water every day.",

"🌎 Small changes by millions of people create a huge impact."

];

document.getElementById("ecoFact").innerHTML=

facts[Math.floor(Math.random()*facts.length)];