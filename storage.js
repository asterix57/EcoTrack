// ===============================
// Local Storage Helper
// ===============================

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function loadData(key) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
}

function removeData(key) {
    localStorage.removeItem(key);
}

// ===============================
// XP System
// ===============================

function getXP() {
    return loadData("ecoXP") || 0;
}

function addXP(amount) {

    let xp = getXP();

    xp += amount;

    saveData("ecoXP", xp);

    return xp;
}

function getLevel(xp) {

    if (xp < 100)
        return "🌱 Seed";

    if (xp < 250)
        return "🌿 Sapling";

    if (xp < 500)
        return "🌳 Tree";

    if (xp < 1000)
        return "🌲 Forest";

    return "🌍 Planet Hero";
}