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
    shrine: {
        count: 0,
        price: 1500000,
        multiplier: 1,
        unlocked: false,
    },
    bank: {
        count: 0,
        price: 25000000,
        multiplier: 1,
        unlocked: false,
    },
    factory: {
        count: 0,
        price: 320000000,
        multiplier: 1,
        unlocked: false,
    },
};
// Variables
        let lastClick = 0
        let woolAmt = document.getElementById('woolAmt');
        let coinAmt = document.getElementById('coinAmt');
        let wpsDisplay = document.getElementById('wpsDisplay');
    // Display
        let shearsCostDisplay = document.getElementById('shearsCostDisplay');
        let sheepCostDisplay = document.getElementById('sheepCostDisplay');
        let shepherdCostDisplay = document.getElementById('shepherdCostDisplay');
        let barnCostDisplay = document.getElementById('barnCostDisplay');
        let pastureCostDisplay = document.getElementById('pastureCostDisplay');
        let shrineCostDisplay = document.getElementById('shrineCostDisplay');
        let bankCostDisplay = document.getElementById('bankCostDisplay');
        let factoryCostDisplay = document.getElementById('factoryCostDisplay');
    // Owned
        let shearsOwned = document.getElementById('shearsOwned');
        let sheepOwned = document.getElementById('sheepOwned');
        let shepherdOwned = document.getElementById('shepherdOwned');
        let barnOwned = document.getElementById('barnOwned');
        let pastureOwned = document.getElementById('pastureOwned');
        let shrineOwned = document.getElementById('shrineOwned');
        let bankOwned = document.getElementById('bankOwned');
        let factoryOwned = document.getElementById('factoryOwned');
    // Constants
        const middleSection = document.getElementById('middleSection');
        const sheepButton = document.getElementById('sheepButton');
        const sellButton = document.getElementById('sellButton');

        const buyShears = document.getElementById('buyShears');
        const buySheep = document.getElementById('buySheep');
        const buyShepherd = document.getElementById('buyShepherd');
        const buyBarn = document.getElementById('buyBarn');
        const buyPasture = document.getElementById('buyPasture');
        const buyShrine = document.getElementById('buyShrine');
        const buyBank = document.getElementById('buyBank');
        const buyFactory = document.getElementById('buyFactory');

// Functions
    // Local Storage
        function saveGame() {
            localStorage.setItem('SheepcrementalSave', JSON.stringify(game))
        };
        function loadGame() {
            const save = JSON.parse(localStorage.getItem('SheepcrementalSave'));
            if (!save) return;
            for (const key in game) {
                if (save[key]) {
                    Object.assign(game[key], save[key]);
                };
            };
            middleSection.querySelectorAll('.middleEntity').forEach(el => el.remove());
            let sheepToLoad = Math.min(game.sheep.count, 50);
            let shepherdToLoad = Math.min(game.shepherd.count, 25);
            for (let i = 0; i < sheepToLoad; i++) spawnEntity('🐑', true);
            for (let i = 0; i < shepherdToLoad; i++) spawnEntity('👩‍🌾', true);
            upd();
        };
        function resetSave() {
            window.removeEventListener('beforeunload', saveGame)
            localStorage.removeItem('SheepcrementalSave');
            location.reload();
        };



    // Display
        function upd(){
            woolAmt.textContent = formatNum(game.stats.wool);
            coinAmt.textContent = formatNum(game.stats.coins);
            wpsDisplay.textContent = formatNum(getWPT()*10);
            shearsCostDisplay.textContent = formatNum(game.shears.price);
            sheepCostDisplay.textContent = formatNum(game.sheep.price);
            shepherdCostDisplay.textContent = formatNum(game.shepherd.price);
            barnCostDisplay.textContent = formatNum(game.barn.price);
            pastureCostDisplay.textContent = formatNum(game.pasture.price);
            shrineCostDisplay.textContent = formatNum(game.shrine.price);
            bankCostDisplay.textContent = formatNum(game.bank.price);
            factoryCostDisplay.textContent = formatNum(game.factory.price);

            shearsOwned.textContent = formatNum(game.shears.count);
            sheepOwned.textContent = formatNum(game.sheep.count);
            shepherdOwned.textContent = formatNum(game.shepherd.count);
            barnOwned.textContent = formatNum(game.barn.count);
            pastureOwned.textContent = formatNum(game.pasture.count);
            shrineOwned.textContent = formatNum(game.shrine.count);
            bankOwned.textContent = formatNum(game.bank.count);
            factoryOwned.textContent = formatNum(game.factory.count);

            // Show buff
                updateBuff(game.shepherd, buyShepherd);
                updateBuff(game.barn, buyBarn);
                updateBuff(game.pasture, buyPasture);
                updateBuff(game.shrine, buyShrine);
                updateBuff(game.bank, buyBank);
                updateBuff(game.factory, buyFactory);

            // Show threshold
                checkUnlock(game.barn, buyBarn, 5000)
                checkUnlock(game.pasture, buyPasture, 60000)
                checkUnlock(game.shrine, buyShrine, 750000)
                checkUnlock(game.bank, buyBank, 12500000)
                checkUnlock(game.factory, buyFactory, 160000000)
        };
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
        };

        function checkUnlock(upgrade, btn, threshold) {
            if (game.stats.coins >= threshold) upgrade.unlocked = true;
            if (upgrade.unlocked) btn.classList.add('show');
        };

        function buyFail(btn) {
            console.log('Not enough currency.');
            btn.classList.add('buyFail');
            setTimeout(() => {
                btn.classList.remove('buyFail');
            }, 125);
        };

        function updateBuff(upgrade, btn) {
            btn.querySelector('.multi').textContent = Number(upgrade.multiplier.toFixed(2));
            btn.querySelector('.untilSelf').textContent = 5 - (upgrade.count % 5);
            const belowEl = btn.querySelector('.untilBelow');
            if (belowEl) belowEl.textContent = 15 - (upgrade.count % 15);
        };
    


    // Sheepfold Visuals
        function spawnEntity(emoji, force = false) {
            if (!force) {
                if (emoji === '🐑' && game.sheep.count >= 50) return;
                if (emoji === '👩‍🌾' && game.shepherd.count >= 25) return;
            };
            const entity = document.createElement('div');
            entity.textContent = emoji;
            entity.classList.add('middleEntity');
            entity.style.top = `${8 + Math.random() * 75}%`;
            entity.style.left = `${8 + Math.random() * 75}%`;
            middleSection.appendChild(entity);
        };

    // Buying & Math
        function purchase(item, scale, btn, emoji = null) {
            if (game.stats.coins >= item.price) {
                item.count++;
                game.stats.coins -= item.price;
                item.price = Math.floor(item.price * scale);
                if (emoji) spawnEntity(emoji);
                return true;
            }
            else {
                buyFail(btn);
                return false;
            };
        };

        function milestones(upgrade, belowUpgrade = null) {
            if (upgrade.count > 0 && upgrade.count % 5 == 0) upgrade.multiplier *= 1.25;
            if (belowUpgrade && upgrade.count > 0 && upgrade.count % 15 == 0) belowUpgrade.multiplier *= 1.5;
        };

        function getWPT() {
            let total = 0;
            total += game.shepherd.count * game.sheep.count * game.shepherd.multiplier;
            total += 10 * game.barn.count * game.sheep.count * game.barn.multiplier;
            total += 100 * game.pasture.count * game.sheep.count * game.pasture.multiplier;
            total += 1000 * game.shrine.count * game.sheep.count * game.shrine.multiplier;
            total += 10000 * game.bank.count * game.sheep.count * game.bank.multiplier;
            total += 100000 * game.factory.count * game.sheep.count * game.factory.multiplier;
            return total;
        };


// Buttons
    sheepButton.onclick = function(){
        if (Date.now() - lastClick < 100) return;
        lastClick = Date.now();
        game.stats.wool += (game.stats.click + game.shears.count) * game.sheep.count;
        upd();
    };
    sellButton.onclick = function() {
        game.stats.coins += (game.stats.wool * game.stats.convRate);
        game.stats.wool = 0;
        upd();
    };


    buyShears.onclick = () => purchase(game.shears, 1.5, buyShears);
    buySheep.onclick = () => purchase(game.sheep, 1.5, buySheep, '🐑');
    buyShepherd.onclick = () => { if (purchase(game.shepherd, 1.35, buyShepherd, '👩‍🌾')) milestones(game.shepherd); };
    buyBarn.onclick = () => { if (purchase(game.barn, 1.5, buyBarn)) milestones(game.barn, game.shepherd); };
    buyPasture.onclick = () => { if (purchase(game.pasture, 1.5, buyPasture)) milestones(game.pasture, game.barn); };
    buyShrine.onclick = () => { if (purchase(game.shrine, 1.5, buyShrine)) milestones(game.shrine, game.pasture); };
    buyBank.onclick = () => { if (purchase(game.bank, 1.5, buyBank)) milestones(game.bank, game.shrine); };
    buyFactory.onclick = () => { if (purchase(game.factory, 1.5, buyFactory)) milestones(game.factory, game.bank); };

    


// Idles
    setInterval(() => {
        game.stats.wool += getWPT();
        upd();
    }, 100);
    setInterval(saveGame, 15000);
// Save <3
    window.addEventListener('beforeunload', saveGame)
// Load
    spawnEntity('🐑');
    upd();
    loadGame();

console.log(`
    🐑 Sheepy Cheatsheet
    • saveGame()    -> Force save
    • resetSave()   -> Wipe save
    • game          -> Inspect game state
`);