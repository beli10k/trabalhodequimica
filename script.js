/* ============================================
   ELEMENTALLY: OS GUARDIÕES DOS CICLOS
   JavaScript - Lógica do Jogo
   ============================================ */

// ============================================
// GAME STATE
// ============================================

let gameState = {
    // Fase e Bioma
    currentPhase: 1,
    currentBiome: 'desert',
    
    // Jogador
    playerLevel: 1,
    score: 0,
    
    // Ciclo da Água
    waterLevel: 30,
    waterPurity: 40,
    waterState: 'liquid',
    
    // Ciclo do Oxigênio
    oxygenLevel: 40,
    co2Level: 60,
    plantCount: 5,
    creatureCount: 8,
    
    // Equilíbrio Ambiental
    environmentalBalance: 35,
    
    // Habilidades
    unlockedAbilities: ['water-state-change'],
    completedChallenges: [],
};

// ============================================
// INICIALIZAÇÃO
// ============================================

/**
 * Inicializa o jogo
 */
function init() {
    updateUI();
    startGameLoop();
}

/**
 * Inicia o loop do jogo
 * Atualiza o estado a cada segundo
 */
function startGameLoop() {
    setInterval(() => {
        tick();
        updateUI();
    }, 1000);
}

// ============================================
// GAME LOOP
// ============================================

/**
 * Atualiza o estado do jogo a cada tick
 * Simula processos naturais:
 * - Produção de oxigênio pelas plantas
 * - Consumo de oxigênio pelas criaturas
 * - Evaporação natural da água
 */
function tick() {
    // Plantas produzem oxigênio naturalmente
    if (gameState.plantCount > 0) {
        const naturalOxygenProduction = gameState.plantCount * 0.5;
        gameState.oxygenLevel = Math.min(100, gameState.oxygenLevel + naturalOxygenProduction);
        gameState.co2Level = Math.max(0, gameState.co2Level - naturalOxygenProduction * 0.8);
    }

    // Criaturas consomem oxigênio naturalmente
    if (gameState.creatureCount > 0) {
        const naturalOxygenConsumption = gameState.creatureCount * 0.3;
        gameState.oxygenLevel = Math.max(0, gameState.oxygenLevel - naturalOxygenConsumption);
        gameState.co2Level = Math.min(100, gameState.co2Level + naturalOxygenConsumption * 0.9);
    }

    // Água evapora naturalmente
    if (gameState.waterLevel > 10) {
        gameState.waterLevel -= 0.5;
    }

    updateEnvironmentalBalance();
}

// ============================================
// CÁLCULOS
// ============================================

/**
 * Calcula o equilíbrio ambiental
 * Fórmula: (Água×0.25 + Oxigênio×0.25 + CO₂_Inverso×0.25 + Biodiversidade×0.25)
 */
function updateEnvironmentalBalance() {
    const waterScore = (gameState.waterLevel + gameState.waterPurity) / 2;
    const oxygenScore = gameState.oxygenLevel;
    const co2Score = 100 - gameState.co2Level;
    const biodiversityScore = Math.min(100, (gameState.plantCount + gameState.creatureCount) * 5);

    gameState.environmentalBalance = Math.round(
        (waterScore * 0.25 + oxygenScore * 0.25 + co2Score * 0.25 + biodiversityScore * 0.25)
    );
}

/**
 * Verifica se o objetivo da fase foi alcançado
 */
function isPhaseObjectiveMet() {
    switch (gameState.currentBiome) {
        case 'desert':
            // Deserto: restaurar água
            return gameState.waterLevel > 60 && gameState.waterPurity > 50;
        case 'forest':
            // Floresta: equilibrar oxigênio
            return gameState.oxygenLevel > 70 && gameState.co2Level < 40;
        case 'swamp':
            // Pântano: neutralizar acidez
            return gameState.waterPurity > 70 && gameState.environmentalBalance > 60;
        case 'core':
            // Coração: equilíbrio perfeito
            return gameState.environmentalBalance > 80;
        default:
            return false;
    }
}

// ============================================
// AÇÕES DO JOGO - CICLO DA ÁGUA
// ============================================

/**
 * Muda o estado da água (sólido, líquido, gasoso)
 * @param {string} state - Novo estado ('solid', 'liquid', 'gas')
 */
function changeWaterState(state) {
    const oldState = gameState.waterState;
    gameState.waterState = state;

    // Evaporação: Líquido → Gasoso
    if (oldState === 'liquid' && state === 'gas') {
        gameState.waterLevel = Math.min(100, gameState.waterLevel + 15);
        gameState.score += 10;
    }
    // Condensação: Gasoso → Líquido
    else if (oldState === 'gas' && state === 'liquid') {
        gameState.waterLevel = Math.max(0, gameState.waterLevel - 10);
        gameState.waterPurity = Math.min(100, gameState.waterPurity + 20);
        gameState.score += 15;
    }
    // Congelamento: Líquido → Sólido
    else if (oldState === 'liquid' && state === 'solid') {
        gameState.waterPurity = Math.min(100, gameState.waterPurity + 10);
        gameState.score += 10;
    }
    // Fusão: Sólido → Líquido
    else if (oldState === 'solid' && state === 'liquid') {
        gameState.waterPurity = Math.max(0, gameState.waterPurity - 5);
        gameState.score += 5;
    }

    updateEnvironmentalBalance();
    updateUI();
}

/**
 * Purifica a água
 * Aumenta a pureza e ganha pontos
 */
function purifyWater() {
    gameState.waterPurity = Math.min(100, gameState.waterPurity + 20);
    gameState.score += 40;
    updateEnvironmentalBalance();
    updateUI();
}

// ============================================
// AÇÕES DO JOGO - CICLO DO OXIGÊNIO
// ============================================

/**
 * Planta uma árvore
 * Aumenta oxigênio, diminui CO₂, consome água
 */
function plantTree() {
    if (gameState.waterLevel > 20) {
        gameState.plantCount += 1;
        gameState.waterLevel -= 5;
        gameState.score += 20;
        gameState.oxygenLevel = Math.min(100, gameState.oxygenLevel + 8);
        gameState.co2Level = Math.max(0, gameState.co2Level - 10);
        updateEnvironmentalBalance();
        updateUI();
    }
}

/**
 * Adiciona uma criatura
 * Diminui oxigênio, aumenta CO₂
 */
function addCreature() {
    gameState.creatureCount += 1;
    gameState.oxygenLevel = Math.max(0, gameState.oxygenLevel - 5);
    gameState.co2Level = Math.min(100, gameState.co2Level + 8);
    updateEnvironmentalBalance();
    updateUI();
}

/**
 * Remove uma criatura
 * Aumenta oxigênio, diminui CO₂
 */
function removeCreature() {
    if (gameState.creatureCount > 0) {
        gameState.creatureCount -= 1;
        gameState.oxygenLevel = Math.min(100, gameState.oxygenLevel + 5);
        gameState.co2Level = Math.max(0, gameState.co2Level - 8);
        updateEnvironmentalBalance();
        updateUI();
    }
}

// ============================================
// AÇÕES DO JOGO - REAÇÕES QUÍMICAS
// ============================================

/**
 * Fotossíntese
 * Reação: 6CO₂ + 6H₂O + Luz → C₆H₁₂O₆ + 6O₂
 * Consome: CO₂ e água
 * Produz: Oxigênio
 */
function performPhotosynthesis() {
    const co2Consumed = Math.min(15, gameState.co2Level);
    const waterConsumed = Math.min(10, gameState.waterLevel);

    if (co2Consumed > 5 && waterConsumed > 3 && gameState.plantCount > 0) {
        gameState.co2Level -= co2Consumed;
        gameState.waterLevel -= waterConsumed;
        gameState.oxygenLevel = Math.min(100, gameState.oxygenLevel + co2Consumed * 0.8);
        gameState.score += 30;
        updateEnvironmentalBalance();
        updateUI();
    }
}

/**
 * Respiração Celular
 * Reação: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energia
 * Consome: Oxigênio
 * Produz: CO₂
 */
function performRespiration() {
    const oxygenConsumed = Math.min(10, gameState.oxygenLevel);

    if (oxygenConsumed > 2 && gameState.creatureCount > 0) {
        gameState.oxygenLevel -= oxygenConsumed;
        gameState.co2Level = Math.min(100, gameState.co2Level + oxygenConsumed * 0.9);
        gameState.score += 10;
        updateEnvironmentalBalance();
        updateUI();
    }
}

/**
 * Decomposição
 * Quebra de matéria orgânica
 * Produz: CO₂ e nutrientes
 */
function performDecomposition() {
    if (gameState.plantCount > 0) {
        const decomposedPlants = Math.floor(gameState.plantCount * 0.1);
        gameState.plantCount -= decomposedPlants;
        gameState.co2Level = Math.min(100, gameState.co2Level + decomposedPlants * 5);
        gameState.waterLevel = Math.min(100, gameState.waterLevel + decomposedPlants * 2);
        gameState.score += decomposedPlants * 5;
        updateEnvironmentalBalance();
        updateUI();
    }
}

/**
 * Neutraliza a acidez
 * Reações ácido-base
 */
function neutralizeAcidity() {
    gameState.waterPurity = Math.min(100, gameState.waterPurity + 15);
    gameState.score += 45;
    updateEnvironmentalBalance();
    updateUI();
}

// ============================================
// PROGRESSÃO DO JOGO
// ============================================

/**
 * Avança para a próxima fase
 */
function advancePhase() {
    if (isPhaseObjectiveMet()) {
        const nextBiomes = {
            'desert': 'forest',
            'forest': 'swamp',
            'swamp': 'core',
            'core': 'desert'
        };
        gameState.currentPhase += 1;
        gameState.currentBiome = nextBiomes[gameState.currentBiome];
        gameState.playerLevel = Math.floor(gameState.score / 100) + 1;
        updateUI();
    }
}

// ============================================
// ATUALIZAÇÃO DA UI
// ============================================

/**
 * Atualiza toda a interface do usuário
 */
function updateUI() {
    updatePlayerInfo();
    updatePhaseStatus();
    updateEnvironmentalBalance();
    updateWaterCycle();
    updateOxygenCycle();
    updateAbilities();
}

/**
 * Atualiza informações do jogador
 */
function updatePlayerInfo() {
    document.getElementById('playerLevel').textContent = Math.floor(gameState.score / 100) + 1;
    document.getElementById('playerScore').textContent = gameState.score;
    document.getElementById('playerPhase').textContent = gameState.currentPhase;
    
    const biomeNames = {
        'desert': 'Deserto',
        'forest': 'Floresta',
        'swamp': 'Pântano',
        'core': 'Coração de Elementia'
    };
    document.getElementById('playerBiome').textContent = biomeNames[gameState.currentBiome];
}

/**
 * Atualiza status da fase
 */
function updatePhaseStatus() {
    const phaseDescriptions = {
        'desert': '🏜️ Você está no Deserto. Restaure o fluxo de água!',
        'forest': '🌲 Você está na Floresta. Equilibre o oxigênio e CO₂!',
        'swamp': '🌿 Você está no Pântano. Neutralize a acidez!',
        'core': '💎 Você está no Coração de Elementia. Alcance o equilíbrio perfeito!'
    };
    
    document.getElementById('phaseTitle').textContent = `Fase ${gameState.currentPhase} - Equilíbrio: ${gameState.environmentalBalance}%`;
    document.getElementById('phaseDescription').textContent = phaseDescriptions[gameState.currentBiome];

    // Mostrar/Ocultar botão de avançar
    const advanceBtn = document.getElementById('advanceBtn');
    if (isPhaseObjectiveMet()) {
        advanceBtn.style.display = 'block';
    } else {
        advanceBtn.style.display = 'none';
    }
}

/**
 * Atualiza exibição do equilíbrio ambiental
 */
function updateEnvironmentalBalance() {
    document.getElementById('balanceValue').textContent = gameState.environmentalBalance + '%';
    document.getElementById('balanceFill').style.width = gameState.environmentalBalance + '%';
    
    let balanceClass = '';
    let balanceText = '';
    
    if (gameState.environmentalBalance >= 80) {
        balanceClass = 'success';
        balanceText = '✓ Equilíbrio Perfeito!';
    } else if (gameState.environmentalBalance >= 60) {
        balanceClass = 'success';
        balanceText = '◐ Equilíbrio Bom';
    } else if (gameState.environmentalBalance >= 40) {
        balanceClass = 'warning';
        balanceText = '◑ Equilíbrio Moderado';
    } else {
        balanceClass = 'danger';
        balanceText = '✗ Equilíbrio Crítico';
    }
    
    const balanceStatus = document.getElementById('balanceStatus');
    balanceStatus.textContent = balanceText;
    balanceStatus.className = 'status-box ' + balanceClass;
}

/**
 * Atualiza exibição do ciclo da água
 */
function updateWaterCycle() {
    document.getElementById('waterLevelValue').textContent = Math.round(gameState.waterLevel) + '%';
    document.getElementById('waterLevelFill').style.width = gameState.waterLevel + '%';
    
    document.getElementById('waterPurityValue').textContent = Math.round(gameState.waterPurity) + '%';
    document.getElementById('waterPurityFill').style.width = gameState.waterPurity + '%';

    const waterStateText = {
        'solid': '❄️ Sólido',
        'liquid': '💧 Líquido',
        'gas': '☁️ Gasoso'
    };
    document.getElementById('waterState').textContent = waterStateText[gameState.waterState];
}

/**
 * Atualiza exibição do ciclo do oxigênio
 */
function updateOxygenCycle() {
    document.getElementById('oxygenLevelValue').textContent = Math.round(gameState.oxygenLevel) + '%';
    document.getElementById('oxygenLevelFill').style.width = gameState.oxygenLevel + '%';
    
    document.getElementById('co2LevelValue').textContent = Math.round(gameState.co2Level) + '%';
    document.getElementById('co2LevelFill').style.width = gameState.co2Level + '%';
    
    document.getElementById('plantCount').textContent = gameState.plantCount;
    document.getElementById('creatureCount').textContent = gameState.creatureCount;
}

/**
 * Atualiza exibição de habilidades desbloqueadas
 */
function updateAbilities() {
    const abilityNames = {
        'water-state-change': '💧 Transformação de Água',
        'water-purification': '🔬 Purificação de Água',
        'photosynthesis-boost': '🌿 Fotossíntese Potenciada',
        'acid-neutralization': '⚗️ Neutralização de Acidez'
    };
    
    const abilitiesContainer = document.getElementById('abilitiesContainer');
    abilitiesContainer.innerHTML = '';
    
    gameState.unlockedAbilities.forEach(ability => {
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = abilityNames[ability] || ability;
        abilitiesContainer.appendChild(badge);
    });
}

// ============================================
// NAVEGAÇÃO DE ABAS
// ============================================

/**
 * Muda a aba principal
 * @param {string} tabName - Nome da aba
 */
function switchTab(tabName) {
    // Ocultar todas as abas
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostrar aba selecionada
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

/**
 * Muda a mini aba (dentro de controles)
 * @param {string} tabName - Nome da mini aba
 */
function switchMiniTab(tabName) {
    // Ocultar todas as mini abas
    document.querySelectorAll('.mini-tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.mini-tab').forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostrar mini aba selecionada
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

/**
 * Muda a aba de regras
 * @param {string} tabName - Nome da aba de regras
 */
function switchRulesTab(tabName) {
    // Ocultar todas as abas de regras
    const rulesContent = document.querySelectorAll('#rules .mini-tab-content');
    rulesContent.forEach(tab => {
        tab.classList.remove('active');
    });
    const rulesButtons = document.querySelectorAll('#rules .mini-tab');
    rulesButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostrar aba de regras selecionada
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

// ============================================
// INICIALIZAÇÃO DO JOGO
// ============================================

window.addEventListener('DOMContentLoaded', init);