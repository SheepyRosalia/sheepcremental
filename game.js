const game = {
    stats: {
        wool: 0,
        coins: 0,
        click: 1,
        convRate: 0.25,
    },
    shears: {
        count: 0,
        price: 20,
    },
    sheep: {
        count: 1,
        price: 100,
    },
    shepherd: {
        count: 0,
        price: 750,
        multiplier: 1,
    },
    barn: {
        count: 0,
        price: 10000,
        multiplier: 1,
        unlocked: false,
    },
    pasture: {
        count: 0,
        price: 120000,
        multiplier: 1,
        unlocked: false,
    },
};
// Variables
        let lastClick = 0
        let woolAmt = document.getElementById('woolAmt');
        let coinAmt = document.getElementById('coinAmt');
    // Display
        let shearsCostDisplay = document.getElementById('shearsCostDisplay');
        let sheepCostDisplay = document.getElementById('sheepCostDisplay');
        let shepherdCostDisplay = document.getElementById('shepherdCostDisplay');
        let barnCostDisplay = document.getElementById('barnCostDisplay');
        let pastureCostDisplay = document.getElementById('pastureCostDisplay');
    // Owned
        let shearsOwned = document.getElementById('shearsOwned');
        let sheepOwned = document.getElementById('sheepOwned');
        let shepherdOwned = document.getElementById('shepherdOwned');;
        let barnOwned = document.getElementById('barnOwned');
        let pastureOwned = document.getElementById('pastureOwned');
    // Constants
        const middleSection = document.getElementById('middleSection');
        const buyShears = document.getElementById('buyShears');
        const buySheep = document.getElementById('buySheep');
        const buyShepherd = document.getElementById('buyShepherd');
        const buyBarn = document.getElementById('buyBarn');
        const buyPasture = document.getElementById('buyPasture');
        const sheepButton = document.getElementById('sheepButton');
        const sellButton = document.getElementById('sellButton');

// Formatting numbers
    const SUFFIXES = [
        '', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc',
        'Ud', 'Dd', 'Td', 'Qad', 'Qid', 'Sxd', 'Spd', 'Ocd', 'Nod', 'Vg'
    ];
    function formatNum(n) {
        if (!Number.isFinite(n)) return 'Infinity';
        if (n < 1000) return Math.floor(n).toString();
        const tier = Math.floor(Math.log10(n) / 3);
        if (tier >= SUFFIXES.length) return n.toExponential(2).replace('+', '');
        const scaled = n / Math.pow(10, tier * 3);
        return Number(scaled.toFixed(2)) + ' ' + SUFFIXES[tier];
    }

// Functions
    function upd(){
        woolAmt.textContent = formatNum(game.stats.wool);
        coinAmt.textContent = formatNum(game.stats.coins);
        shearsCostDisplay.textContent = formatNum(game.shears.price);
        sheepCostDisplay.textContent = formatNum(game.sheep.price);
        shepherdCostDisplay.textContent = formatNum(game.shepherd.price);
        barnCostDisplay.textContent = formatNum(game.barn.price)
        pastureCostDisplay.textContent = formatNum(game.pasture.price)

        shearsOwned.textContent = formatNum(game.shears.count)
        sheepOwned.textContent = formatNum(game.sheep.count)
        shepherdOwned.textContent = formatNum(game.shepherd.count)
        barnOwned.textContent = formatNum(game.barn.count)
        pastureOwned.textContent = formatNum(game.pasture.count)

        // Show threshold
            if (game.stats.coins >= 5000) {
                game.barn.unlocked = true;
            };
            if (game.barn.unlocked == true) {
                buyBarn.classList.add('show')
            }

            if (game.stats.coins >= 60000) {
                game.pasture.unlocked = true;
            };
            if (game.pasture.unlocked == true) {
                buyPasture.classList.add('show')
            }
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
        game.stats.wool += (game.stats.click + game.shears.count) * game.sheep.count;
        upd();
    };

    function purchase(item, scale, btn, emoji) {
        if (game.stats.coins >= item.price) {
            item.count++;
            game.stats.coins -= item.price;
            item.price = Math.floor(item.price * scale);
            if (emoji) spawnEntity(emoji);
            upd();
            return true;
        }
        else {
            buyFail(btn);
            return false;
        };
    };

// Buttons
    buyShears.onclick = () => purchase(game.shears, 1.5, buyShears);
    buySheep.onclick = () => purchase(game.sheep, 1.5, buySheep, '🐑');
    buyShepherd.onclick = () => {
        if (purchase(game.shepherd, 1.25, buyShepherd, '👩‍🌾')){
        if (game.shepherd.count > 0 && game.shepherd.count % 15 == 0) game.shepherd.multiplier += 2.5;
        };
    };
    buyBarn.onclick = () => {
        if (purchase(game.barn, 1.5, buyBarn)) {
            if (game.barn.count > 0 && game.barn.count % 5 == 0 ) game.shepherd.multiplier += 1.25;
            if (game.barn.count > 0 && game.barn.count % 15 == 0 ) game.barn.multiplier += 2.5;
        };
    };
    buyPasture.onclick = () => {
        if (purchase(game.pasture, 1.5, buyPasture)) {
            if (game.pasture.count > 0 && game.pasture.count % 5 == 0 ) game.shepherd.multiplier += 2.5;
            if (game.pasture.count > 0 && game.pasture.count % 15 == 0 ) game.pasture.multiplier += 3;
        };
    };

    sellButton.onclick = function() {
        game.stats.coins += (game.stats.wool * game.stats.convRate);
        game.stats.wool = 0;
        upd();
    };


// Idles
    setInterval(() => {
        game.stats.wool += game.shepherd.count * game.sheep.count * game.shepherd.multiplier;
        upd();
    }, 100);

    setInterval(() => {
        game.stats.wool += 10 * game.barn.count * game.sheep.count * game.barn.multiplier;
    }, 100);

    setInterval(() => {
        game.stats.wool += 100 * game.pasture.count * game.sheep.count * game.pasture.multiplier;
    }, 100);

// Load
    spawnEntity('🐑');
    upd();