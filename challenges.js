const challenges = [

"🚲 Ride your bike today.",

"🥤 Use a reusable water bottle.",

"🌱 Eat one vegetarian meal.",

"💡 Turn off unused lights.",

"🚿 Take a 5 minute shower.",

"♻️ Recycle one item today.",

"🚶 Walk instead of driving.",

"🌳 Plant a tree or a flower."

];

const today = new Date().getDate();

const challenge = challenges[today % challenges.length];

const challengeBox = document.getElementById("dailyChallenge");

if(challengeBox){

challengeBox.innerHTML = challenge;

}