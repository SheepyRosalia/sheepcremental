const game = {
    wool: 0,
    coins: 0,
    sheep: 1,
    click: 1,
    shears: 0,
    shepherds: 0,
    shepherdMulti: 1,
    shearsPrice: 20,
    sheepPrice: 100,
    shepherdPrice: 750,
    convRate: 0.25
};
let lastClick = 0
let woolAmt = document.getElementById('woolAmt');
let coinAmt = document.getElementById('coinAmt');
let sheepCostDisplay = document.getElementById('sheepCostDisplay');
let shearsCostDisplay = document.getElementById('shearsCostDisplay');
let shepherdCostDisplay = document.getElementById('shepherdCostDisplay');
const middleSection = document.getElementById('middleSection');
const buyShears = document.getElementById('buyShears');
const buySheep = document.getElementById('buySheep');
const buyShepherd = document.getElementById('buyShepherd');
const sheepButton = document.getElementById('sheepButton');
const sellButton = document.getElementById('sellButton');

function upd(){
    woolAmt.textContent = Math.floor(game.wool);
    coinAmt.textContent = Math.floor(game.coins);
    shearsCostDisplay.textContent = game.shearsPrice;
    sheepCostDisplay.textContent = game.sheepPrice;
    shepherdCostDisplay.textContent = game.shepherdPrice;
};
function buyFail(btn) {
    console.log('Not enough currency.');
    btn.classList.add('buyFail');
    setTimeout(() => {
        btn.classList.remove('buyFail');
    }, 125);
};
let i = 0;
function spawnEntity(emoji) {
    if (i < 50) {
    const entity = document.createElement('div');
    entity.textContent = emoji;
    entity.classList.add('middleEntity');
    entity.style.top = Math.random() * 85 + '%';
    entity.style.left = Math.random() * 85 + '%';
    middleSection.appendChild(entity);
    i++;
    };
};

sheepButton.onclick = function(){
    if (Date.now() - lastClick < 100) return;
    lastClick = Date.now();
    game.wool += (game.click + game.shears) * game.sheep;
    upd();
};
buyShears.onclick = function() {
    if (game.coins >= game.shearsPrice) {
        game.shears++;
        game.coins -= game.shearsPrice;
        game.shearsPrice = Math.floor(game.shearsPrice * 1.5);
        upd();
    }
    else {
        buyFail(buyShears);
    };
};
buySheep.onclick = function() {
    if (game.coins >= game.sheepPrice) {
        game.sheep++;
        game.coins -= game.sheepPrice;
        game.sheepPrice = Math.floor(game.sheepPrice * 1.5);
        spawnEntity('🐑');
        upd();
    }
    else {
        buyFail(buySheep);
    };
};
buyShepherd.onclick = function() {
    if (game.coins >= game.shepherdPrice) {
        game.shepherds++;
        game.coins -= game.shepherdPrice;
        game.shepherdPrice = Math.floor(game.shepherdPrice * 1.25);
        if (game.shepherds === 15) game.shepherdMulti = 3
        spawnEntity('👩‍🌾');
        upd();
    }
    else {
        buyFail(buyShepherd);
    };
};
sellButton.onclick = function() {
    game.coins += (game.wool * game.convRate);
    game.wool = 0;
    upd();
};
setInterval(() => {
    game.wool += game.shepherds * game.sheep * game.shepherdMulti;
    upd();
}, 100);

spawnEntity('🐑');
upd();