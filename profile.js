const saveButton = document.getElementById("saveProfile");

const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const countryInput = document.getElementById("country");

const profile = loadData("profile");

if(profile){

nameInput.value = profile.name;
ageInput.value = profile.age;
countryInput.value = profile.country;

}

saveButton.addEventListener("click",()=>{

const user={

name:nameInput.value,

age:ageInput.value,

country:countryInput.value

};

saveData("profile",user);

alert("✅ Profile Saved!");

});

document.getElementById("xp").innerHTML=getXP();

document.getElementById("level").innerHTML=getLevel(getXP());

const history=loadData("history") || [];

document.getElementById("logs").innerHTML=history.length;

const log=loadData("todayLog");

let badgeCount=0;

if(history.length>=1) badgeCount++;

if(log && log.transport==="Bike") badgeCount++;

if(log && (log.food==="Vegetarian" || log.food==="Vegan")) badgeCount++;

if(log && log.carbon<8) badgeCount++;

if(getXP()>=500) badgeCount++;

if(getLevel(getXP())==="🌳 Tree") badgeCount++;

if(getLevel(getXP())==="🌲 Forest") badgeCount++;

if(getLevel(getXP())==="🌍 Planet Hero") badgeCount++;

document.getElementById("badges").innerHTML=badgeCount;
const exportButton = document.getElementById("exportData");

exportButton.addEventListener("click",()=>{

const data = JSON.stringify(localStorage);

const blob = new Blob([data],{

type:"application/json"

});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="EcoTrackData.json";

link.click();

});