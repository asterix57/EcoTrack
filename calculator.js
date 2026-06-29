const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", calculate);

function calculate() {

    const foodChoice = document.getElementById("food").value;
    const transportChoice = document.getElementById("transport").value;

    const distance = Number(document.getElementById("distance").value);
    const electricityUsed = Number(document.getElementById("electricity").value);
    const showerMinutes = Number(document.getElementById("water").value);

    let total = 0;

    total += foods[foodChoice];
    total += transport[transportChoice] * distance;
    total += electricity.kWh * electricityUsed;
    total += water.ShowerMinute * showerMinutes;

    document.getElementById("result").innerHTML =
        total.toFixed(2) + " kg CO₂";

    const today = new Date().toLocaleDateString();

    const log = {

        date: today,

        food: foodChoice,

        transport: transportChoice,

        distance,

        electricity: electricityUsed,

        water: showerMinutes,

        carbon: Number(total.toFixed(2))

    };

    saveData("todayLog", log);

    let history = loadData("history") || [];

    history = history.filter(item => item.date !== today);

    history.push(log);

    saveData("history", history);

    // XP

    let earned = 100;

    if (foodChoice === "Vegetarian" || foodChoice === "Vegan")
        earned += 30;

    if (transportChoice === "Walking" || transportChoice === "Bike")
        earned += 40;

    if (total < 10)
        earned += 50;

    const xp = addXP(earned);

    alert("🌱 Saved!\n\nYou earned " + earned + " XP!");
}