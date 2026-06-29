const grid = document.getElementById("badgeGrid");

const log = loadData("todayLog");
const xp = getXP();
const history = loadData("history") || [];

const badges = [

{
emoji:"🏅",
title:"First Footprint",
desc:"Log your first day.",
color:"#FFD700",
done:history.length>=1
},

{
emoji:"🚲",
title:"Bike Hero",
desc:"Travel by bike.",
color:"#3B82F6",
done:log && log.transport==="Bike"
},

{
emoji:"🥗",
title:"Vegetarian Hero",
desc:"Eat a vegetarian or vegan meal.",
color:"#22C55E",
done:log && (log.food==="Vegetarian" || log.food==="Vegan")
},

{
emoji:"🌍",
title:"Eco Champion",
desc:"Keep your footprint below 8 kg CO₂.",
color:"#10B981",
done:log && log.carbon < 8
},

{
emoji:"⭐",
title:"500 XP Club",
desc:"Earn 500 XP.",
color:"#FACC15",
done:xp >= 500
},

{
emoji:"🌳",
title:"Tree Guardian",
desc:"Reach Tree Level.",
color:"#15803D",
done:getLevel(xp)==="🌳 Tree"
},

{
emoji:"🌲",
title:"Forest Protector",
desc:"Reach Forest Level.",
color:"#166534",
done:getLevel(xp)==="🌲 Forest"
},

{
emoji:"👑",
title:"Planet Hero",
desc:"Reach Planet Hero Level.",
color:"#8B5CF6",
done:getLevel(xp)==="🌍 Planet Hero"
}

];

let unlocked = 0;

badges.forEach(b => {

if(b.done) unlocked++;

const card = document.createElement("div");

card.className = "badge";

if(!b.done){
card.classList.add("locked");
}

card.innerHTML = `

<div class="badgeIcon">
${b.emoji}
</div>

<h2>${b.title}</h2>

<p>${b.desc}</p>

<div class="status">

${b.done ? "✅ Unlocked" : "🔒 Locked"}

</div>

`;

card.querySelector(".badgeIcon").style.background =
`linear-gradient(135deg, ${b.color}, ${b.color}CC)`;

grid.appendChild(card);

});

document.getElementById("badgeCount").innerHTML = unlocked;

document.getElementById("badgeProgress").style.width =
(unlocked / badges.length * 100) + "%";

document.getElementById("xpText").innerHTML =
"⭐ Total XP: " + xp;

document.getElementById("levelText").innerHTML =
"🌱 Current Level: " + getLevel(xp);