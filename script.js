const auras = [
    { name: 'Nothing', rarity: 1, rarityLevel: 'common', biome: null, color: 'common', effect: null },
    { name: 'Common', rarity: 2, rarityLevel: 'common', biome: 'classic', color: 'common', effect: null },
    { name: 'Uncommon', rarity: 4, rarityLevel: 'uncommon', biome: 'classic', color: 'uncommon', effect: 'sparkle' },
    { name: 'Good', rarity: 5, rarityLevel: 'common', biome: 'classic', color: 'common', effect: null },
    { name: 'Natural', rarity: 8, rarityLevel: 'common', biome: 'classic', color: 'common', effect: null },
    { name: 'Rare', rarity: 16, rarityLevel: 'rare', biome: 'classic', color: 'rare', effect: 'light' },
    { name: 'Divinus', rarity: 32, rarityLevel: 'rare', biome: 'classic', color: 'rare', effect: 'divineLight' },
    { name: 'Crystallized', rarity: 64, rarityLevel: 'rare', biome: 'classic', color: 'rare', effect: 'crystal' },
    { name: 'Rage', rarity: 128, rarityLevel: 'rare', biome: 'classic', color: 'rare', effect: 'fire' },
    { name: 'Topaz', rarity: 150, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'gemShine' },
    { name: 'Glacier', rarity: 256, rarityLevel: 'epic', biome: 'snowy', color: 'epic', effect: 'ice' },
    { name: 'Ruby', rarity: 350, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'redGlow' },
    { name: 'Forbidden', rarity: 404, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'dark' },
    { name: 'Emerald', rarity: 500, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'greenGlow' },
    { name: 'Gilded', rarity: 512, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'gold' },
    { name: 'Ink', rarity: 700, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'inkSplash' },
    { name: 'Jackpot', rarity: 777, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'jackpotExplode' },
    { name: 'Sapphire', rarity: 800, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'blueGlow' },
    { name: 'Aquamarine', rarity: 900, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'water' },
    { name: 'Wind', rarity: 900, rarityLevel: 'epic', biome: 'windy', color: 'epic', effect: 'wind' },
    { name: 'Diaboli', rarity: 1004, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'devil' },
    { name: 'Precious', rarity: 1024, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'precious' },
    { name: 'Glock', rarity: 1700, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'gun' },
    { name: 'Magnetic', rarity: 2048, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'magnetic' },
    { name: 'Ash', rarity: 2300, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'ash' },
    { name: 'Player', rarity: 3000, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'player' },
    { name: 'Fault', rarity: 3000, rarityLevel: 'legendary', biome: 'glitched', color: 'legendary', effect: 'fault' },
    { name: 'Sidereum', rarity: 4096, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'star' },
    { name: 'Bleeding', rarity: 4444, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'blood' },
    { name: 'Lunar', rarity: 5000, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'moon' },
    { name: 'Solar', rarity: 5000, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'sun' },
    { name: 'Flushed', rarity: 6900, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'flush' },
    { name: 'Hazard', rarity: 7000, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'hazard' },
    { name: 'Quartz', rarity: 8192, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'quartz' },
    { name: 'Lost Soul', rarity: 9200, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'soul' },
    { name: 'Undead', rarity: 10000, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'undead' },
    { name: 'Corrosive', rarity: 12000, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'corrode' },
    { name: 'Rage: Heated', rarity: 12800, rarityLevel: 'mythical', biome: 'classic', color: 'mythical', effect: 'heatedFire' },
    { name: 'Ink Leak', rarity: 14000, rarityLevel: 'mythical', biome: 'classic', color: 'mythical', effect: 'leak' },
    { name: 'Powered', rarity: 16384, rarityLevel: 'mythical', biome: 'classic', color: 'mythical', effect: 'power' },
    { name: 'Aquatic', rarity: 40000, rarityLevel: 'mythical', biome: 'classic', color: 'mythical', effect: 'waterWave' },
    { name: 'Flushed: Lobotomy', rarity: 69000, rarityLevel: 'mythical', biome: 'classic', color: 'mythical', effect: 'lobotomy' },
    { name: 'Hazard Rays', rarity: 70000, rarityLevel: 'mythical', biome: 'corruption', color: 'mythical', effect: 'rays' },
    { name: 'Nautilus', rarity: 70000, rarityLevel: 'mythical', biome: 'classic', color: 'mythical', effect: 'nautilus' },
    { name: 'Permafrost', rarity: 24500, rarityLevel: 'mythical', biome: 'snowy', color: 'mythical', effect: 'frost' },
    { name: 'Diaboli: Void', rarity: 100400, rarityLevel: 'divine', biome: 'classic', color: 'divine', effect: 'void' },
    { name: 'Jade', rarity: 125000, rarityLevel: 'divine', biome: 'classic', color: 'divine', effect: 'jade' },
    { name: 'Aether', rarity: 180000, rarityLevel: 'divine', biome: 'classic', color: 'divine', effect: 'aether' },
    { name: 'Bounded', rarity: 200000, rarityLevel: 'divine', biome: 'classic', color: 'divine', effect: 'bound' },
    { name: 'Celestial', rarity: 350000, rarityLevel: 'divine', biome: 'classic', color: 'divine', effect: 'celestial' },
    { name: 'Galaxy', rarity: 500000, rarityLevel: 'divine', biome: 'starfall', color: 'divine', effect: 'galaxy' },
    { name: 'Lunar: Full Moon', rarity: 500000, rarityLevel: 'divine', biome: 'classic', color: 'divine', effect: 'fullMoon' },
    { name: 'Twilight', rarity: 600000, rarityLevel: 'divine', biome: 'classic', color: 'divine', effect: 'twilight' },
    { name: 'Arcane', rarity: 1000000, rarityLevel: 'divine', biome: 'classic', color: 'divine', effect: 'arcane' },
    { name: 'Starscourge', rarity: 1000000, rarityLevel: 'divine', biome: 'starfall', color: 'divine', effect: 'scourge' },
    { name: 'Magnetic: Reverse Polarity', rarity: 1024000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'reverseMagnetic' },
    { name: 'Astral', rarity: 1336000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'astral' },
    { name: 'Gravitational', rarity: 2000000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'gravity' },
    { name: 'Eclipse', rarity: 5000000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'eclipse' },
    { name: 'Hyper-Chroma', rarity: 10000000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'chroma' },
    { name: 'A.T.L.A.S.', rarity: 50000000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'atlas' },
    { name: 'Matrix Steampunk', rarity: 100000000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'steam' },
    { name: 'Glitchglitch', rarity: 1000000000, rarityLevel: 'transcendent', biome: 'glitched', color: 'transcendent', effect: 'glitch' },
    { name: 'Eden', rarity: 5000000000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'eden' },
    { name: 'Oppression', rarity: 10000000000, rarityLevel: 'transcendent', biome: 'corruption', color: 'transcendent', effect: 'oppress' },
    { name: 'Oblivion', rarity: 50000000000, rarityLevel: 'transcendent', biome: 'null', color: 'transcendent', effect: 'oblivion' },
    { name: 'Starrider', rarity: 5000, rarityLevel: 'legendary', biome: 'starfall', color: 'legendary', effect: 'rideStar' },
    { name: 'Comet', rarity: 12000, rarityLevel: 'mythical', biome: 'starfall', color: 'mythical', effect: 'comet' },
    { name: 'Exotic', rarity: 99999, rarityLevel: 'mythical', biome: 'classic', color: 'mythical', effect: 'exotic' },
    { name: 'Undead: Devil', rarity: 100000, rarityLevel: 'divine', biome: 'classic', color: 'divine', effect: 'devilUndead' },
    { name: 'Kyawthuite', rarity: 850000, rarityLevel: 'divine', biome: 'classic', color: 'divine', effect: 'kyaw' },
    { name: 'Stormal', rarity: 30000, rarityLevel: 'mythical', biome: 'windy', color: 'mythical', effect: 'storm' },
    { name: 'Two Stars', rarity: 1000, rarityLevel: 'epic', biome: 'dreamspace', color: 'epic', effect: 'twoStars' },
    { name: 'Three Stars', rarity: 10000, rarityLevel: 'legendary', biome: 'dreamspace', color: 'legendary', effect: 'threeStars' },
    { name: 'Meteor', rarity: 50000, rarityLevel: 'mythical', biome: 'starfall', color: 'mythical', effect: 'meteor' },
    { name: 'Voidwalker', rarity: 2000000, rarityLevel: 'transcendent', biome: 'null', color: 'transcendent', effect: 'voidWalk' },
    { name: 'Neon', rarity: 75000, rarityLevel: 'mythical', biome: 'glitched', color: 'mythical', effect: 'neon' },
    { name: 'Aurora', rarity: 250000, rarityLevel: 'divine', biome: 'snowy', color: 'divine', effect: 'aurora' },
    { name: 'Prismatic', rarity: 1500000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'prism' }
];

let gameState = {
    inventory: [],
    luck: 1,
    coins: 0,
    totalRolls: 0,
    streak: 0,
    lastDaily: null,
    afkInterval: null,
    potionTimers: { luck: 0, coin: 0, streak: 0, global: 0 },
    activeEffect: null,
    effectInterval: null,
    activeAuraRarity: 0,
    achievements: {}
};

let auraCounts = { common: 0, uncommon: 0, rare: 0, epic: 0, legendary: 0, mythical: 0, divine: 0, transcendent: 0 };
let consoleActive = false;

function loadGame() {
    try {
        const saved = localStorage.getItem('auraRNGPerfect');
        if (saved) {
            gameState = { ...gameState, ...JSON.parse(saved) };
        }
        updateAuraCounts();
        updateDisplay();
        checkDaily();
        startPotionTimers();
        setupAFK();
        if (gameState.activeEffect) {
            startPersistentEffect(gameState.activeEffect, gameState.activeAuraRarity);
        }
    } catch (e) {
        alert('Oyun yüklenirken hata oluştu!');
    }
}

function saveGame() {
    try {
        localStorage.setItem('auraRNGPerfect', JSON.stringify(gameState));
    } catch (e) {
        alert('Oyun kaydedilirken hata oluştu!');
    }
}

function startPotionTimers() {
    setInterval(() => {
        let updated = false;
        if (gameState.potionTimers.luck > 0) {
            gameState.potionTimers.luck--;
            if (gameState.potionTimers.luck <= 0) gameState.luck = Math.max(1, gameState.luck / 2);
            updated = true;
        }
        if (gameState.potionTimers.coin > 0) {
            gameState.potionTimers.coin--;
            updated = true;
        }
        if (gameState.potionTimers.streak > 0) {
            gameState.potionTimers.streak--;
            updated = true;
        }
        if (gameState.potionTimers.global > 0) {
            gameState.potionTimers.global--;
            if (gameState.potionTimers.global <= 0) gameState.luck = Math.max(1, gameState.luck / 1.5);
            updated = true;
        }
        if (updated) {
            updateDisplay();
            saveGame();
        }
    }, 1000);
}

function calculateTotalProb() {
    let total = 0;
    const currentBiome = document.getElementById('biomeSelect').value;
    auras.forEach(aura => {
        let effectiveRarity = aura.rarity / (gameState.luck * gameState.luck); // Şansı karekök ile güçlendir
        if (aura.biome && currentBiome === aura.biome) effectiveRarity /= 2; // Biome bonusu
        total += 1 / Math.max(effectiveRarity, 1); // Minimum 1, sıfır bölme hatasını önler
    });
    return total;
}

function roll(multi = 1) {
    try {
        for (let i = 0; i < multi; i++) {
            const spinner = document.getElementById('spinner');
            const rollBtn = document.getElementById('rollBtn');
            const lastAura = document.getElementById('lastAura');
            spinner.style.display = 'block';
            rollBtn.disabled = true;
            lastAura.innerHTML = `Rolling... Şans: ${gameState.luck.toFixed(1)}x`;
            setTimeout(() => {
                spinner.style.display = 'none';
                rollBtn.disabled = false;
                const totalProb = calculateTotalProb();
                let rand = Math.random();
                let cumulative = 0;
                let selectedAura = auras[0];

                for (let aura of auras) {
                    let effectiveRarity = aura.rarity / (gameState.luck * gameState.luck); // Şansı daha agresif uygula
                    const currentBiome = document.getElementById('biomeSelect').value;
                    if (aura.biome && currentBiome === aura.biome) effectiveRarity /= 2;
                    let prob = (1 / Math.max(effectiveRarity, 1)) / totalProb;
                    cumulative += prob;
                    if (rand <= cumulative) {
                        selectedAura = { ...aura };
                        break;
                    }
                }

                lastAura.innerHTML = `<div class="${selectedAura.color} aura">${selectedAura.name} (1/${selectedAura.rarity} - ${selectedAura.rarityLevel}) | Şans: ${gameState.luck.toFixed(1)}x</div>`;

                showRarityEffect(selectedAura.rarityLevel, selectedAura.rarity);
                if (selectedAura.effect && selectedAura.rarity > gameState.activeAuraRarity) {
                    clearPersistentEffect();
                    startPersistentEffect(selectedAura.effect, selectedAura.rarity);
                }

                if (!gameState.inventory.some(inv => inv.name === selectedAura.name)) {
                    gameState.inventory.push(selectedAura);
                }

                gameState.totalRolls++;
                let coinGain = Math.floor(Math.random() * 5) + 1;
                if (gameState.potionTimers.coin > 0) coinGain *= 2;
                if (['common', 'uncommon', 'rare'].includes(selectedAura.rarityLevel)) {
                    gameState.coins += coinGain;
                    auraCounts[selectedAura.rarityLevel]++;
                    gameState.streak += (gameState.potionTimers.streak > 0 ? 2 : 1);
                } else {
                    gameState.coins += Math.floor(selectedAura.rarity / 1000) * coinGain;
                    auraCounts[selectedAura.rarityLevel]++;
                    gameState.streak = 0;
                }
                updateCraftButtons();
                updateDisplay();
                saveGame();
                checkAchievement('roll');
            }, 1500);
        }
    } catch (e) {
        alert('Roll sırasında hata oluştu!');
    }
}

function showRarityEffect(level, rarity) {
    try {
        const body = document.body;
        let bgColor = 'linear-gradient(135deg, #111, #333)';
        let duration = 1000;
        let particleCount = 0;
        let shakeIntensity = 0;
        if (rarity >= 10000000000) {
            bgColor = 'linear-gradient(45deg, #ff0000, #ffff00, #00ff00, #0000ff, #ff00ff)';
            duration = 6000;
            particleCount = 200;
            shakeIntensity = 20;
            createConfetti(300);
            shakeScreen(shakeIntensity, 3000);
            playSound(2500);
        } else if (rarity >= 1000000) {
            bgColor = '#ff1493';
            duration = 4000;
            particleCount = 100;
            shakeIntensity = 10;
            createParticles(particleCount, '#ff1493');
            shakeScreen(shakeIntensity, 1500);
            playSound(1500);
        } else if (rarity >= 100000) {
            bgColor = '#6bcf7f';
            duration = 3000;
            particleCount = 60;
            createParticles(particleCount, '#6bcf7f');
            shakeScreen(5, 1000);
            playSound(1200);
        } else if (rarity >= 10000) {
            bgColor = '#ffd93d';
            duration = 2000;
            particleCount = 40;
            createParticles(particleCount, '#ffd93d');
            shakeScreen(5, 1000);
            playSound(1000);
        } else if (rarity >= 1000) {
            bgColor = '#ff6b6b';
            duration = 1500;
            particleCount = 30;
            createParticles(particleCount, '#ff6b6b');
            playSound(800);
        } else if (rarity >= 100) {
            bgColor = '#9013fe';
            duration = 1000;
            particleCount = 20;
            createParticles(particleCount, '#9013fe');
            playSound(600);
        } else {
            bgColor = '#4a90e2';
            duration = 500;
            playSound(400);
        }
        body.style.background = bgColor;
        setTimeout(() => { if (!gameState.activeEffect) body.style.background = 'linear-gradient(135deg, #111, #333)'; }, duration);
    } catch (e) {
        alert('Rarity efekti sırasında hata oluştu!');
    }
}

function showAuraEffect(effectType) {
    try {
        const effectColors = {
            sparkle: '#ffffff',
            light: '#ffffff',
            divineLight: '#ff69b4',
            crystal: '#b0e0e6',
            fire: '#ff4500',
            gemShine: '#ffd700',
            ice: '#00bfff',
            redGlow: '#ff0000',
            dark: '#4b0082',
            greenGlow: '#00ff00',
            gold: '#ffd700',
            inkSplash: '#000080',
            jackpotExplode: '#ffd700',
            blueGlow: '#0000ff',
            water: '#00b7eb',
            wind: '#b0e0e6',
            devil: '#ff4500',
            precious: '#ff4500',
            gun: '#555555',
            magnetic: '#4682b4',
            ash: '#696969',
            player: '#ffffff',
            fault: '#ff00ff',
            star: '#ffff00',
            blood: '#8b0000',
            moon: '#c0c0c0',
            sun: '#ffa500',
            flush: '#ff69b4',
            hazard: '#ffff00',
            quartz: '#e6e6fa',
            soul: '#dda0dd',
            undead: '#228b22',
            corrode: '#006400',
            heatedFire: '#ff4500',
            leak: '#000080',
            power: '#ff0000',
            waterWave: '#00b7eb',
            lobotomy: '#ff69b4',
            rays: '#ffff00',
            nautilus: '#4682b4',
            frost: '#00bfff',
            void: '#4b0082',
            jade: '#00ff7f',
            aether: '#e0ffff',
            bound: '#ff4500',
            celestial: '#87ceeb',
            galaxy: '#4b0082',
            fullMoon: '#c0c0c0',
            twilight: '#483d8b',
            arcane: '#9400d3',
            scourge: '#ff0000',
            reverseMagnetic: '#4682b4',
            astral: '#00ced1',
            gravity: '#4b0082',
            eclipse: '#4b0082',
            chroma: '#ffd700',
            atlas: '#ffd700',
            steam: '#a9a9a9',
            glitch: '#ff00ff',
            eden: '#00ff00',
            oppress: '#4b0082',
            oblivion: '#4b0082',
            rideStar: '#ffff00',
            comet: '#ff4500',
            exotic: '#ff4500',
            devilUndead: '#ff4500',
            kyaw: '#00fa9a',
            storm: '#4682b4',
            twoStars: '#ffff00',
            threeStars: '#ffff00',
            voidWalk: '#4b0082',
            neon: '#ff00ff',
            aurora: '#00ff7f',
            prism: '#ffd700'
        };

        switch (effectType) {
            case 'meteor':
                createMeteors(40);
                break;
            case 'eclipse':
                createEclipse();
                break;
            case 'fire':
            case 'heatedFire':
            case 'devil':
            case 'devilUndead':
                createFlameWaves(30);
                break;
            case 'ice':
            case 'frost':
                createParticles(40, effectColors[effectType], true);
                break;
            case 'sparkle':
                createParticles(30, effectColors[effectType], true);
                break;
            case 'light':
                createLightBeams(20);
                break;
            case 'divineLight':
            case 'redGlow':
            case 'greenGlow':
            case 'blueGlow':
            case 'moon':
            case 'sun':
            case 'jade':
            case 'fullMoon':
            case 'aurora':
                createAuraRings(10, effectColors[effectType]);
                break;
            case 'crystal':
            case 'gemShine':
            case 'gold':
            case 'quartz':
            case 'celestial':
            case 'galaxy':
            case 'scourge':
            case 'astral':
            case 'kyaw':
            case 'twoStars':
            case 'threeStars':
            case 'rideStar':
                createStarBursts(20, effectColors[effectType]);
                break;
            case 'jackpotExplode':
            case 'chroma':
            case 'prism':
                createConfetti(50);
                break;
            default:
                if (effectColors[effectType]) {
                    createParticles(20, effectColors[effectType], true);
                } else {
                    createParticles(20, '#ffffff', true); // Varsayılan beyaz efekt
                    console.log(`Bilinmeyen efekt: ${effectType}`);
                }
                break;
        }
    } catch (e) {
        alert('Aura efekti sırasında hata oluştu!');
    }
}

function startPersistentEffect(effectType, rarity = 0) {
    try {
        if (gameState.effectInterval) clearInterval(gameState.effectInterval);
        document.getElementById('clearEffect').classList.remove('hidden');
        gameState.activeEffect = effectType;
        gameState.activeAuraRarity = rarity;
        gameState.effectInterval = setInterval(() => {
            showAuraEffect(effectType);
        }, 4000);
        saveGame();
    } catch (e) {
        alert('Kalıcı efekt başlatılırken hata oluştu!');
    }
}

function clearPersistentEffect() {
    try {
        if (gameState.effectInterval) {
            clearInterval(gameState.effectInterval);
            gameState.effectInterval = null;
            gameState.activeEffect = null;
            gameState.activeAuraRarity = 0;
            document.getElementById('clearEffect').classList.add('hidden');
            document.body.style.background = 'linear-gradient(135deg, #111, #333)';
            saveGame();
        }
    } catch (e) {
        alert('Efekt kaldırılırken hata oluştu!');
    }
}

function useAura(auraName) {
    try {
        const aura = gameState.inventory.find(inv => inv.name === auraName);
        if (aura) {
            if (aura.effect) {
                clearPersistentEffect();
                startPersistentEffect(aura.effect, aura.rarity);
                alert(`${aura.name} aurasının efekti aktif edildi!`);
            } else {
                alert('Bu aura\'da özel efekt yok!');
            }
        } else {
            alert('Aura bulunamadı!');
        }
    } catch (e) {
        alert('Aura kullanırken hata oluştu!');
    }
}

function createMeteors(count) {
    for (let i = 0; i < count; i++) {
        const meteor = document.createElement('div');
        meteor.className = 'meteor';
        meteor.style.left = Math.random() * 100 + 'vw';
        meteor.style.animationDelay = Math.random() * 1 + 's';
        document.body.appendChild(meteor);
        setTimeout(() => meteor.remove(), 2000);
    }
}

function createEclipse() {
    const eclipse = document.createElement('div');
    eclipse.className = 'eclipse';
    document.body.appendChild(eclipse);
    setTimeout(() => eclipse.remove(), 4000);
}

function createParticles(count, color = '#fff', burst = false) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.background = color;
        particle.style.animationDelay = Math.random() * 0.5 + 's';
        if (burst) {
            particle.style.transform = `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px)`;
        }
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 2000);
    }
}

function createConfetti(count) {
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style['--hue'] = Math.random() * 360;
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3000);
    }
}

function createFlameWaves(count) {
    for (let i = 0; i < count; i++) {
        const flame = document.createElement('div');
        flame.className = 'flame-wave';
        flame.style.left = Math.random() * 100 + 'vw';
        flame.style.top = Math.random() * 100 + 'vh';
        flame.style.animationDelay = Math.random() * 1 + 's';
        document.body.appendChild(flame);
        setTimeout(() => flame.remove(), 2000);
    }
}

function createStarBursts(count, color) {
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star-burst';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.background = color;
        star.style.animationDelay = Math.random() * 1 + 's';
        document.body.appendChild(star);
        setTimeout(() => star.remove(), 2000);
    }
}

function createLightBeams(count) {
    for (let i = 0; i < count; i++) {
        const beam = document.createElement('div');
        beam.className = 'light-beam';
        beam.style.left = Math.random() * 100 + 'vw';
        beam.style.animationDelay = Math.random() * 1 + 's';
        document.body.appendChild(beam);
        setTimeout(() => beam.remove(), 2000);
    }
}

function createAuraRings(count, color) {
    for (let i = 0; i < count; i++) {
        const ring = document.createElement('div');
        ring.className = 'aura-ring';
        ring.style.left = Math.random() * 100 + 'vw';
        ring.style.top = Math.random() * 100 + 'vh';
        ring.style.borderColor = color;
        ring.style.animationDelay = Math.random() * 1.5 + 's';
        document.body.appendChild(ring);
        setTimeout(() => ring.remove(), 3000);
    }
}

function shakeScreen(intensity, duration) {
    let start = Date.now();
    function shake() {
        const elapsed = Date.now() - start;
        if (elapsed < duration) {
            const x = (Math.random() - 0.5) * intensity;
            const y = (Math.random() - 0.5) * intensity;
            document.body.style.transform = `translate(${x}px, ${y}px)`;
            requestAnimationFrame(shake);
        } else {
            document.body.style.transform = '';
        }
    }
    shake();
}

function playSound(freq = 400) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gainNode.gain.setValueAtTime(0.4, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.6);
        oscillator.start(audioCtx.currentTime);
        oscillator.stop(audioCtx.currentTime + 0.6);
    } catch (e) {
        alert('Ses efekti oynatılırken hata oluştu!');
    }
}

function sellAura(auraName) {
    try {
        const auraIndex = gameState.inventory.findIndex(inv => inv.name === auraName);
        if (auraIndex !== -1) {
            const aura = gameState.inventory[auraIndex];
            const sellPrice = Math.floor(aura.rarity / 100);
            gameState.coins += sellPrice;
            if (gameState.activeEffect === aura.effect && aura.rarity === gameState.activeAuraRarity) {
                clearPersistentEffect();
            }
            gameState.inventory.splice(auraIndex, 1);
            auraCounts[aura.rarityLevel]--;
            alert(`${aura.name} satıldı! ${sellPrice} coin kazandın.`);
            updateCraftButtons();
            updateDisplay();
            saveGame();
        } else {
            alert('Satılacak aura bulunamadı!');
        }
    } catch (e) {
        alert('Aura satılırken hata oluştu!');
    }
}

function openConsole() {
    try {
        const password = document.getElementById('consoleInput').value;
        const consoleOutput = document.getElementById('consoleOutput');
        if (password === 'xwedetune') {
            consoleActive = true;
            document.getElementById('consoleInput').value = '';
            document.getElementById('consoleInput').placeholder = 'Komut gir (örn: help)';
            document.getElementById('consoleBtn').textContent = 'Komut Çalıştır';
            consoleOutput.classList.remove('hidden');
            consoleOutput.textContent = 'Konsol açıldı! Komutları görmek için "help" yaz.';
        } else {
            alert('Geçersiz şifre!');
        }
    } catch (e) {
        alert('Konsol açılırken hata oluştu!');
    }
}

function processCommand(command) {
    try {
        const consoleOutput = document.getElementById('consoleOutput');
        const parts = command.trim().split(' ');
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        if (!consoleActive) {
            consoleOutput.textContent = 'Önce konsolu aç! Şifre: xwedetune';
            return;
        }

        switch (cmd) {
            case 'help':
                consoleOutput.textContent = `
Komutlar:
- add_aura <name>: Belirtilen aura'yı envantere ekler (örn: add_aura Eclipse)
- add_coins <amount>: Belirtilen miktarda coin ekler (örn: add_coins 1000)
- clear_inventory: Envanteri sıfırlar
- reset_coins: Coin'leri sıfırlar
- set_luck <amount>: Şansı belirler (örn: set_luck 10)
- set_biome <biome>: Biome'u değiştirir (örn: set_biome snowy)
- clear_effects: Aktif efektleri kaldırır
- help: Bu yardım mesajını gösterir
                `;
                break;
            case 'add_aura':
                if (args.length < 1) {
                    consoleOutput.textContent = 'Hata: Aura adı gerekli! Örn: add_aura Eclipse';
                    return;
                }
                const auraName = args.join(' ');
                const aura = auras.find(a => a.name.toLowerCase() === auraName.toLowerCase());
                if (aura) {
                    if (!gameState.inventory.some(inv => inv.name === aura.name)) {
                        gameState.inventory.push({ ...aura });
                        auraCounts[aura.rarityLevel]++;
                        consoleOutput.textContent = `${aura.name} envantere eklendi!`;
                        updateCraftButtons();
                        updateDisplay();
                        saveGame();
                    } else {
                        consoleOutput.textContent = `Hata: ${aura.name} zaten envanterde!`;
                    }
                } else {
                    consoleOutput.textContent = `Hata: ${auraName} adında aura bulunamadı!`;
                }
                break;
            case 'add_coins':
                if (args.length < 1 || isNaN(args[0]) || args[0] <= 0) {
                    consoleOutput.textContent = 'Hata: Geçerli bir coin miktarı gir! Örn: add_coins 1000';
                    return;
                }
                const coins = parseInt(args[0]);
                gameState.coins += coins;
                consoleOutput.textContent = `${coins} coin eklendi!`;
                updateDisplay();
                saveGame();
                break;
            case 'clear_inventory':
                gameState.inventory = [];
                auraCounts = { common: 0, uncommon: 0, rare: 0, epic: 0, legendary: 0, mythical: 0, divine: 0, transcendent: 0 };
                clearPersistentEffect();
                consoleOutput.textContent = 'Envanter sıfırlandı!';
                updateCraftButtons();
                updateDisplay();
                saveGame();
                break;
            case 'reset_coins':
                gameState.coins = 0;
                consoleOutput.textContent = 'Coinler sıfırlandı!';
                updateDisplay();
                saveGame();
                break;
            case 'set_luck':
                if (args.length < 1 || isNaN(args[0]) || args[0] <= 0) {
                    consoleOutput.textContent = 'Hata: Geçerli bir şans miktarı gir! Örn: set_luck 10';
                    return;
                }
                const luck = parseFloat(args[0]);
                gameState.luck = luck;
                consoleOutput.textContent = `Şans ${luck}x olarak ayarlandı!`;
                updateDisplay();
                saveGame();
                break;
            case 'set_biome':
                if (args.length < 1) {
                    consoleOutput.textContent = 'Hata: Biome adı gerekli! Örn: set_biome snowy';
                    return;
                }
                const biome = args[0].toLowerCase();
                const validBiomes = ['classic', 'snowy', 'windy', 'starfall', 'null', 'glitched', 'corruption', 'dreamspace'];
                if (validBiomes.includes(biome)) {
                    document.getElementById('biomeSelect').value = biome;
                    consoleOutput.textContent = `Biome ${biome} olarak ayarlandı!`;
                    updateDisplay();
                    saveGame();
                } else {
                    consoleOutput.textContent = `Hata: Geçersiz biome! Geçerli biyomlar: ${validBiomes.join(', ')}`;
                }
                break;
            case 'clear_effects':
                clearPersistentEffect();
                consoleOutput.textContent = 'Tüm aktif efektler kaldırıldı!';
                break;
            default:
                consoleOutput.textContent = 'Hata: Geçersiz komut! Komutları görmek için "help" yaz.';
        }
    } catch (e) {
        document.getElementById('consoleOutput').textContent = 'Komut çalıştırılırken hata oluştu!';
    }
}

function setupAFK() {
    try {
        const afkSelect = document.getElementById('afkSelect');
        afkSelect.addEventListener('change', (e) => {
            if (gameState.afkInterval) clearInterval(gameState.afkInterval);
            const interval = parseInt(e.target.value);
            if (interval > 0) {
                gameState.afkInterval = setInterval(() => {
                    if (document.visibilityState === 'visible') roll(1);
                }, interval);
            }
        });
        if (afkSelect.value !== 'off') {
            gameState.afkInterval = setInterval(() => {
                if (document.visibilityState === 'visible') roll(1);
            }, parseInt(afkSelect.value));
        }
    } catch (e) {
        alert('AFK sistemi kurulurken hata oluştu!');
    }
}

function craftBasic() {
    try {
        if (auraCounts.common >= 3) {
            auraCounts.common -= 3;
            const crafted = auras.find(a => a.name === 'Atomic') || { name: 'Atomic', rarity: 1180, rarityLevel: 'epic', biome: 'classic', color: 'epic', effect: 'gemShine' };
            gameState.inventory.push(crafted);
            auraCounts.epic++;
            alert('Basic Craft Başarılı! Atomic (Epic) Aura Elde Edildi.');
            updateCraftButtons();
            updateDisplay();
            saveGame();
            showRarityEffect('epic', 1180);
        } else {
            alert('Yetersiz Common aura! (3 gerekli)');
        }
    } catch (e) {
        alert('Craft sırasında hata oluştu!');
    }
}

function craftAdvanced() {
    try {
        if (auraCounts.epic >= 5) {
            auraCounts.epic -= 5;
            const crafted = auras.find(a => a.name === 'Forbidden') || { name: 'Forbidden', rarity: 404, rarityLevel: 'legendary', biome: 'classic', color: 'legendary', effect: 'dark' };
            gameState.inventory.push(crafted);
            auraCounts.legendary++;
            alert('Advanced Craft Başarılı! Forbidden (Legendary) Aura Elde Edildi.');
            updateCraftButtons();
            updateDisplay();
            saveGame();
            showRarityEffect('legendary', 404);
        } else {
            alert('Yetersiz Epic aura! (5 gerekli)');
        }
    } catch (e) {
        alert('Craft sırasında hata oluştu!');
    }
}

function craftMaster() {
    try {
        if (auraCounts.legendary >= 10) {
            auraCounts.legendary -= 10;
            const crafted = auras.find(a => a.name === 'Eclipse') || { name: 'Eclipse', rarity: 5000000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'eclipse' };
            gameState.inventory.push(crafted);
            auraCounts.transcendent++;
            alert('Master Craft Başarılı! Eclipse (Transcendent) Aura Elde Edildi.');
            updateCraftButtons();
            updateDisplay();
            saveGame();
            showRarityEffect('transcendent', 5000000);
        } else {
            alert('Yetersiz Legendary aura! (10 gerekli)');
        }
    } catch (e) {
        alert('Craft sırasında hata oluştu!');
    }
}

function craftUltimate() {
    try {
        if (auraCounts.mythical >= 3) {
            auraCounts.mythical -= 3;
            const crafted = auras.find(a => a.name === 'A.T.L.A.S.') || { name: 'A.T.L.A.S.', rarity: 50000000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'atlas' };
            gameState.inventory.push(crafted);
            auraCounts.transcendent++;
            alert('Ultimate Craft Başarılı! A.T.L.A.S. (Transcendent) Aura Elde Edildi.');
            updateCraftButtons();
            updateDisplay();
            saveGame();
            showRarityEffect('transcendent', 50000000);
        } else {
            alert('Yetersiz Mythical aura! (3 gerekli)');
        }
    } catch (e) {
        alert('Craft sırasında hata oluştu!');
    }
}

function craftTranscendent() {
    try {
        if (auraCounts.divine >= 5) {
            auraCounts.divine -= 5;
            const crafted = auras.find(a => a.name === 'Eden') || { name: 'Eden', rarity: 5000000000, rarityLevel: 'transcendent', biome: 'classic', color: 'transcendent', effect: 'eden' };
            gameState.inventory.push(crafted);
            auraCounts.transcendent++;
            alert('Transcendent Craft Başarılı! Eden (Transcendent) Aura Elde Edildi.');
            updateCraftButtons();
            updateDisplay();
            saveGame();
            showRarityEffect('transcendent', 5000000000);
        } else {
            alert('Yetersiz Divine aura! (5 gerekli)');
        }
    } catch (e) {
        alert('Craft sırasında hata oluştu!');
    }
}

function buyItem(item, cost) {
    try {
        if (gameState.coins < cost) {
            alert('Yetersiz coin!');
            return;
        }
        gameState.coins -= cost;
        switch (item) {
            case 'luck':
                gameState.luck *= 2;
                gameState.potionTimers.luck = 300;
                alert(`Luck Potion alındı! Şans ${gameState.luck.toFixed(1)}x oldu (5 dakika).`);
                break;
            case 'coin':
                gameState.potionTimers.coin = 180;
                alert('Coin Booster alındı! 3 dakika boyunca 2x coin kazancı.');
                break;
            case 'streak':
                gameState.potionTimers.streak = 240;
                alert('Streak Potion alındı! 4 dakika boyunca her roll +2 streak.');
                break;
            case 'multi':
                roll(10);
                alert('Multi-Roll Ticket alındı! 10 roll yapıldı.');
                break;
            case 'booster':
                gameState.luck *= 1.5;
                gameState.potionTimers.global = 3600;
                alert(`Global Booster alındı! Şans ${gameState.luck.toFixed(1)}x oldu (1 saat).`);
                break;
            default:
                alert('Geçersiz item!');
                return;
        }
        updateDisplay();
        saveGame();
    } catch (e) {
        alert('Item satın alınırken hata oluştu!');
    }
}

function updateAuraCounts() {
    try {
        auraCounts = { common: 0, uncommon: 0, rare: 0, epic: 0, legendary: 0, mythical: 0, divine: 0, transcendent: 0 };
        gameState.inventory.forEach(aura => {
            auraCounts[aura.rarityLevel]++;
        });
    } catch (e) {
        alert('Aura sayıları güncellenirken hata oluştu!');
    }
}

function updateDisplay() {
    try {
        document.getElementById('luck').textContent = `Luck: ${gameState.luck.toFixed(1)}x`;
        document.getElementById('coins').textContent = `Coins: ${gameState.coins}`;
        document.getElementById('totalRolls').textContent = `Total Rolls: ${gameState.totalRolls}`;
        document.getElementById('streak').textContent = `Streak: ${gameState.streak}`;
        document.getElementById('potion').textContent = `Aktif Potion: ${
            gameState.potionTimers.luck > 0 ? 'Luck ' + gameState.potionTimers.luck + 's, ' : ''
        }${
            gameState.potionTimers.coin > 0 ? 'Coin ' + gameState.potionTimers.coin + 's, ' : ''
        }${
            gameState.potionTimers.streak > 0 ? 'Streak ' + gameState.potionTimers.streak + 's, ' : ''
        }${
            gameState.potionTimers.global > 0 ? 'Global ' + gameState.potionTimers.global + 's' : 'Yok'
        }`;
        document.getElementById('basicCount').textContent = `Mevcut Common: ${auraCounts.common}/3`;
        document.getElementById('advancedCount').textContent = `Mevcut Epic: ${auraCounts.epic}/5`;
        document.getElementById('masterCount').textContent = `Mevcut Legendary: ${auraCounts.legendary}/10`;
        document.getElementById('ultimateCount').textContent = `Mevcut Mythical: ${auraCounts.mythical}/3`;
        document.getElementById('transcendentCount').textContent = `Mevcut Divine: ${auraCounts.divine}/5`;
        const inventoryDiv = document.getElementById('inventoryContent');
        inventoryDiv.innerHTML = gameState.inventory.map(aura => `
            <div class="${aura.color} aura">
                ${aura.name} (1/${aura.rarity} - ${aura.rarityLevel})
                <button class="use-btn" onclick="useAura('${aura.name}')">Kullan</button>
                <button class="sell-btn" onclick="sellAura('${aura.name}')">Sat</button>
            </div>
        `).join('');
        // Tahmini nadir aura olasılığını göster
        const totalProb = calculateTotalProb();
        let epicOrHigherProb = 0;
        auras.forEach(aura => {
            if (['epic', 'legendary', 'mythical', 'divine', 'transcendent'].includes(aura.rarityLevel)) {
                let effectiveRarity = aura.rarity / (gameState.luck * gameState.luck);
                const currentBiome = document.getElementById('biomeSelect').value;
                if (aura.biome && currentBiome === aura.biome) effectiveRarity /= 2;
                epicOrHigherProb += (1 / Math.max(effectiveRarity, 1)) / totalProb;
            }
        });
        document.getElementById('rollBtn').textContent = `ROLL YAP! (Yaklaşık Nadir Şans: ${(epicOrHigherProb * 100).toFixed(2)}%)`;
    } catch (e) {
        alert('Ekran güncellenirken hata oluştu!');
    }
}

function updateCraftButtons() {
    try {
        document.getElementById('craftBasic').disabled = auraCounts.common < 3;
        document.getElementById('craftAdvanced').disabled = auraCounts.epic < 5;
        document.getElementById('craftMaster').disabled = auraCounts.legendary < 10;
        document.getElementById('craftUltimate').disabled = auraCounts.mythical < 3;
        document.getElementById('craftTranscendent').disabled = auraCounts.divine < 5;
    } catch (e) {
        alert('Craft butonları güncellenirken hata oluştu!');
    }
}

function checkDaily() {
    try {
        const now = new Date();
        const last = gameState.lastDaily ? new Date(gameState.lastDaily) : null;
        if (!last || now - last >= 24 * 60 * 60 * 1000) {
            document.getElementById('dailyBtn').disabled = false;
        } else {
            document.getElementById('dailyBtn').disabled = true;
        }
    } catch (e) {
        alert('Günlük ödül kontrol edilirken hata oluştu!');
    }
}

function claimDaily() {
    try {
        const now = new Date();
        const last = gameState.lastDaily ? new Date(gameState.lastDaily) : null;
        if (!last || now - last >= 24 * 60 * 60 * 1000) {
            const reward = Math.floor(Math.random() * 201) + 100;
            gameState.coins += reward;
            gameState.lastDaily = now.toISOString();
            document.getElementById('dailyBtn').disabled = true;
            alert(`Günlük ödül alındı! ${reward} coin kazandın.`);
            updateDisplay();
            saveGame();
        } else {
            alert('Günlük ödül zaten alındı! Yarın tekrar dene.');
        }
    } catch (e) {
        alert('Günlük ödül alınırken hata oluştu!');
    }
}

function checkAchievement(type) {
    try {
        if (type === 'roll') {
            if (gameState.totalRolls >= 100 && !gameState.achievements?.roll100) {
                gameState.coins += 500;
                gameState.achievements = gameState.achievements || {};
                gameState.achievements.roll100 = true;
                alert('Başarım: 100 Roll! 500 coin kazandın.');
                saveGame();
            }
            if (gameState.totalRolls >= 1000 && !gameState.achievements?.roll1000) {
                gameState.coins += 5000;
                gameState.achievements = gameState.achievements || {};
                gameState.achievements.roll1000 = true;
                alert('Başarım: 1000 Roll! 5000 coin kazandın.');
                saveGame();
            }
        }
    } catch (e) {
        alert('Başarım kontrol edilirken hata oluştu!');
    }
}

function initEventListeners() {
    try {
        document.getElementById('rollBtn').addEventListener('click', () => roll(1));
        document.getElementById('dailyBtn').addEventListener('click', claimDaily);
        document.getElementById('consoleBtn').addEventListener('click', () => {
            if (consoleActive) {
                processCommand(document.getElementById('consoleInput').value);
            } else {
                openConsole();
            }
        });
        document.getElementById('clearEffect').addEventListener('click', clearPersistentEffect);
        document.getElementById('craftBasic').addEventListener('click', craftBasic);
        document.getElementById('craftAdvanced').addEventListener('click', craftAdvanced);
        document.getElementById('craftMaster').addEventListener('click', craftMaster);
        document.getElementById('craftUltimate').addEventListener('click', craftUltimate);
        document.getElementById('craftTranscendent').addEventListener('click', craftTranscendent);
        document.getElementById('buyLuck').addEventListener('click', () => buyItem('luck', 100));
        document.getElementById('buyCoin').addEventListener('click', () => buyItem('coin', 200));
        document.getElementById('buyStreak').addEventListener('click', () => buyItem('streak', 150));
        document.getElementById('buyMulti').addEventListener('click', () => buyItem('multi', 500));
        document.getElementById('buyBooster').addEventListener('click', () => buyItem('booster', 1000));
        document.getElementById('biomeSelect').addEventListener('change', () => {
            updateDisplay();
            saveGame();
        });
    } catch (e) {
        alert('Olay dinleyicileri başlatılırken hata oluştu!');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadGame();
    initEventListeners();
});