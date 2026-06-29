const button = document.getElementById("saveGoal");

const display = document.getElementById("goalDisplay");

const progress = document.getElementById("progressFill");

const progressText = document.getElementById("progressText");

function updateGoal(){

const goal = loadData("goal");

const today = loadData("todayLog");

if(goal){

display.innerHTML = goal + " kg CO₂";

if(today){

let percent = ((goal - today.carbon) / goal) * 100;

percent = Math.max(0, Math.min(100, percent));

progress.style.width = percent + "%";

progressText.innerHTML = Math.round(percent) + "% Complete";

}

}

}

button.addEventListener("click",()=>{

const goal = Number(document.getElementById("goalInput").value);

saveData("goal",goal);

updateGoal();

});

updateGoal();