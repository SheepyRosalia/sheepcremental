const game = {
    wool: 0,
    coins: 0,
    sheep: 1,
    click: 1,
    shears: 1,
    shepherds: 0,
    sheepPrice: 20,
    convRate: 0.5
};
let woolAmt = document.getElementById('woolAmt');
let coinAmt = document.getElementById('coinAmt');
let buySheep = document.getElementById('buySheep');
let sheepCostDisplay = document.getElementById('sheepCostDisplay');
const sheepButton = document.getElementById('sheepButton');
const sellButton = document.getElementById('sellButton');

function upd(){
    woolAmt.textContent = Math.round(game.wool);
    coinAmt.textContent = Math.round(game.coins)
};

sheepButton.onclick = function(){
    game.wool += game.click * game.sheep * game.shears
    upd()
};
buySheep.onclick = function(){
    if (game.coins >= game.sheepPrice) {
        game.sheep += 1
        game.coins -= game.sheepPrice
        game.sheepPrice = Math.round(game.sheepPrice * 1.2)
        upd()
        sheepCostDisplay.textContent = game.sheepPrice
    }
    else {
        console.log('Not enough currency.')
    };
};
sellButton.onclick = function() {
    game.coins += game.wool * game.convRate
    game.wool = 0
    upd()
};