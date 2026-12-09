const game = {
    wool: 0,
    coins: 0,
    sheep: 1,
    click: 1,
    shears: 0,
    shepherds: 0,
    shearsPrice: 20,
    sheepPrice: 100,
    shepherdPrice: 500,
    convRate: 0.25
};
let lastClick = 0
let woolAmt = document.getElementById('woolAmt');
let coinAmt = document.getElementById('coinAmt');
let sheepCostDisplay = document.getElementById('sheepCostDisplay');
let shearsCostDisplay = document.getElementById('shearsCostDisplay');
let shepherdCostDisplay = document.getElementById('shepherdCostDisplay');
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
        btn.classList.remove('buyFail')
    }, 125);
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
    game.wool += (5 * game.shepherds * game.sheep) * 0.1;
    upd();
}, 100);

upd();