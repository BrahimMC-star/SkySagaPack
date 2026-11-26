/* ==========================================================================
   Minecraft Bedrock Coinflip Prototypes — Shared Data, Pixel SVGs & Helpers
   ========================================================================== */

window.MC_COINFLIP = (function () {
  // Detect if embedded in index.html iframe
  if (window.self !== window.top) {
    document.documentElement.classList.add('in-iframe');
  }

  // Format coin numbers (e.g., 50000 -> "50 000" or compact "50k")
  function formatCoins(n) {
    return Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function formatShort(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'k';
    return String(n);
  }

  // 8x8 pixel-art Minecraft player head SVG generator
  const HEAD_PALETTES = {
    steve: {
      hair: '#3B281B', skin: '#C69676', skin2: '#B58464',
      eyeW: '#FFFFFF', eyeP: '#4B3E94', mouth: '#8A563C', accent: '#5A3A28'
    },
    alex: {
      hair: '#C46827', skin: '#E2B493', skin2: '#D1A07E',
      eyeW: '#FFFFFF', eyeP: '#3B7A3B', mouth: '#B06A52', accent: '#A6521C'
    },
    knight: {
      hair: '#6B7280', skin: '#9CA3AF', skin2: '#4B5563',
      eyeW: '#111827', eyeP: '#55FFFF', mouth: '#374151', accent: '#D1D5DB'
    },
    goldking: {
      hair: '#FFD94A', skin: '#D4A17C', skin2: '#C18E68',
      eyeW: '#FFFFFF', eyeP: '#2A2A35', mouth: '#8C5E3C', accent: '#E09F1F'
    },
    ender: {
      hair: '#141418', skin: '#1E1E24', skin2: '#111115',
      eyeW: '#E59BFF', eyeP: '#C640FF', mouth: '#111115', accent: '#2E2E38'
    },
    ninja: {
      hair: '#1D2230', skin: '#D8AB8B', skin2: '#1D2230',
      eyeW: '#FFFFFF', eyeP: '#FF5555', mouth: '#161A26', accent: '#B83232'
    },
    creeper: {
      hair: '#3EA33E', skin: '#52C452', skin2: '#3B963B',
      eyeW: '#141414', eyeP: '#141414', mouth: '#141414', accent: '#6CE06C'
    },
    fox: {
      hair: '#D96B27', skin: '#E8833A', skin2: '#F2EFE9',
      eyeW: '#FFFFFF', eyeP: '#1C1C22', mouth: '#2B2B33', accent: '#B84E14'
    },
    you: {
      hair: '#2663B8', skin: '#D4A383', skin2: '#C08E6D',
      eyeW: '#FFFFFF', eyeP: '#2E8B57', mouth: '#8E5840', accent: '#55FFFF'
    }
  };

  function playerHeadSVG(styleKey) {
    const p = HEAD_PALETTES[styleKey] || HEAD_PALETTES.steve;
    if (styleKey === 'creeper') {
      return `<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
        <rect width="8" height="8" fill="${p.skin}"/>
        <rect x="0" y="0" width="2" height="2" fill="${p.accent}"/>
        <rect x="6" y="0" width="2" height="2" fill="${p.hair}"/>
        <rect x="2" y="6" width="2" height="2" fill="${p.hair}"/>
        <rect x="1" y="2" width="2" height="2" fill="${p.eyeP}"/>
        <rect x="5" y="2" width="2" height="2" fill="${p.eyeP}"/>
        <rect x="3" y="4" width="2" height="2" fill="${p.mouth}"/>
        <rect x="2" y="5" width="1" height="3" fill="${p.mouth}"/>
        <rect x="5" y="5" width="1" height="3" fill="${p.mouth}"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="8" height="8" fill="${p.skin}"/>
      <rect x="0" y="0" width="8" height="2" fill="${p.hair}"/>
      <rect x="0" y="2" width="1" height="2" fill="${p.hair}"/>
      <rect x="7" y="2" width="1" height="2" fill="${p.hair}"/>
      <rect x="2" y="0" width="4" height="1" fill="${p.accent}"/>
      <rect x="1" y="4" width="1" height="1" fill="${p.eyeW}"/>
      <rect x="2" y="4" width="1" height="1" fill="${p.eyeP}"/>
      <rect x="5" y="4" width="1" height="1" fill="${p.eyeP}"/>
      <rect x="6" y="4" width="1" height="1" fill="${p.eyeW}"/>
      <rect x="3" y="5" width="2" height="1" fill="${p.skin2}"/>
      <rect x="2" y="6" width="4" height="1" fill="${p.mouth}"/>
      <rect x="2" y="7" width="4" height="1" fill="${p.skin2}"/>
    </svg>`;
  }

  // Pixel Gold Coin SVG (Pile = Ingot/Shield emblem, Face = Crown/Star emblem)
  function coinSVG(side) {
    if (side === 'Face') {
      return `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="4" y="1" width="8" height="14" fill="#B57B14"/>
        <rect x="2" y="3" width="12" height="10" fill="#B57B14"/>
        <rect x="1" y="4" width="14" height="8" fill="#B57B14"/>
        <rect x="4" y="2" width="8" height="12" fill="#FFD94A"/>
        <rect x="2" y="4" width="12" height="8" fill="#FFD94A"/>
        <rect x="3" y="3" width="10" height="10" fill="#F2B829"/>
        <rect x="4" y="3" width="6" height="2" fill="#FFF3A1"/>
        <rect x="3" y="4" width="2" height="4" fill="#FFF3A1"/>
        <!-- Crown / Face emblem -->
        <rect x="5" y="6" width="1" height="4" fill="#7A4C06"/>
        <rect x="10" y="6" width="1" height="4" fill="#7A4C06"/>
        <rect x="7" y="5" width="2" height="5" fill="#7A4C06"/>
        <rect x="5" y="9" width="6" height="2" fill="#7A4C06"/>
        <rect x="7" y="7" width="2" height="1" fill="#55FFFF"/>
      </svg>`;
    }
    // Pile (Gold coin with diagonal sheen / P bar)
    return `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="4" y="1" width="8" height="14" fill="#9E650C"/>
      <rect x="2" y="3" width="12" height="10" fill="#9E650C"/>
      <rect x="1" y="4" width="14" height="8" fill="#9E650C"/>
      <rect x="4" y="2" width="8" height="12" fill="#E8A925"/>
      <rect x="2" y="4" width="12" height="8" fill="#E8A925"/>
      <rect x="3" y="3" width="10" height="10" fill="#FFD94A"/>
      <rect x="4" y="3" width="5" height="2" fill="#FFF5B8"/>
      <!-- Pile / Ingot emblem -->
      <rect x="5" y="6" width="6" height="4" fill="#8C5408"/>
      <rect x="6" y="7" width="4" height="2" fill="#FFE680"/>
      <rect x="7" y="5" width="2" height="6" fill="#8C5408"/>
      <rect x="7" y="6" width="2" height="4" fill="#FFF5B8"/>
    </svg>`;
  }

  // Pixel Gold Ingot SVG (for "Créer un duel" / Balance)
  function ingotSVG() {
    return `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="5" width="10" height="7" fill="#7A4E0B"/>
      <rect x="2" y="7" width="12" height="5" fill="#7A4E0B"/>
      <rect x="4" y="5" width="8" height="2" fill="#FFF3A1"/>
      <rect x="3" y="7" width="10" height="3" fill="#FFD94A"/>
      <rect x="3" y="10" width="10" height="1" fill="#D49219"/>
      <rect x="5" y="6" width="4" height="1" fill="#FFFFFF"/>
    </svg>`;
  }

  // Pixel Confirm Checkmark (Green)
  function checkSVG() {
    return `<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="9" y="2" width="2" height="2" fill="#59DE6B"/>
      <rect x="8" y="3" width="2" height="2" fill="#59DE6B"/>
      <rect x="7" y="4" width="2" height="2" fill="#59DE6B"/>
      <rect x="6" y="5" width="2" height="2" fill="#59DE6B"/>
      <rect x="5" y="6" width="2" height="2" fill="#59DE6B"/>
      <rect x="4" y="7" width="2" height="2" fill="#59DE6B"/>
      <rect x="3" y="6" width="2" height="2" fill="#59DE6B"/>
      <rect x="2" y="5" width="2" height="2" fill="#59DE6B"/>
      <rect x="1" y="4" width="2" height="2" fill="#59DE6B"/>
    </svg>`;
  }

  // Pixel Cancel Cross (Red)
  function crossSVG() {
    return `<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="2" width="2" height="2" fill="#FF5555"/>
      <rect x="3" y="3" width="2" height="2" fill="#FF5555"/>
      <rect x="4" y="4" width="4" height="4" fill="#FF5555"/>
      <rect x="7" y="3" width="2" height="2" fill="#FF5555"/>
      <rect x="8" y="2" width="2" height="2" fill="#FF5555"/>
      <rect x="3" y="7" width="2" height="2" fill="#FF5555"/>
      <rect x="2" y="8" width="2" height="2" fill="#FF5555"/>
      <rect x="7" y="7" width="2" height="2" fill="#FF5555"/>
      <rect x="8" y="8" width="2" height="2" fill="#FF5555"/>
    </svg>`;
  }

  // Pixel Refresh Icon
  function refreshSVG() {
    return `<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="1" width="6" height="2" fill="#55FFFF"/>
      <rect x="8" y="2" width="2" height="3" fill="#55FFFF"/>
      <rect x="10" y="3" width="1" height="2" fill="#55FFFF"/>
      <rect x="7" y="4" width="4" height="1" fill="#55FFFF"/>
      <rect x="3" y="9" width="6" height="2" fill="#55FFFF"/>
      <rect x="2" y="7" width="2" height="3" fill="#55FFFF"/>
      <rect x="1" y="7" width="4" height="1" fill="#55FFFF"/>
    </svg>`;
  }

  // Initial mock open duels
  const INITIAL_DUELS = [
    { id: 1, creator: 'SkyKing_FR', head: 'goldking', bet: 50000, side: 'Pile' },
    { id: 2, creator: 'NetherFox',  head: 'fox',      bet: 10000, side: 'Face' },
    { id: 3, creator: 'KuroNinja',  head: 'ninja',    bet: 100000, side: 'Pile' },
    { id: 4, creator: 'AlexBuild',  head: 'alex',     bet: 25000, side: 'Face' },
    { id: 5, creator: 'EnderVex',   head: 'ender',    bet: 5000,  side: 'Pile' },
    { id: 6, creator: 'IronGuard',  head: 'knight',   bet: 75000, side: 'Face' }
  ];

  const EXTRA_POOL = [
    { creator: 'CreeperZ',  head: 'creeper',  bet: 15000,  side: 'Pile' },
    { creator: 'StevePro',  head: 'steve',    bet: 200000, side: 'Face' },
    { creator: 'LunaCraft', head: 'alex',     bet: 30000,  side: 'Pile' },
    { creator: 'ShadowMC',  head: 'ender',    bet: 45000,  side: 'Face' },
    { creator: 'MidasBed',  head: 'goldking', bet: 120000, side: 'Pile' }
  ];

  const INITIAL_HISTORY = [
    { winner: 'SkyKing_FR', loser: 'StevePro',  bet: 50000,  result: 'Pile' },
    { winner: 'NetherFox',  loser: 'CreeperZ',  bet: 10000,  result: 'Face' },
    { winner: 'KuroNinja',  loser: 'AlexBuild', bet: 100000, result: 'Pile' },
    { winner: 'EnderVex',   loser: 'IronGuard', bet: 25000,  result: 'Pile' },
    { winner: 'AlexBuild',  loser: 'LunaCraft', bet: 15000,  result: 'Face' },
    { winner: 'IronGuard',  loser: 'ShadowMC',  bet: 40000,  result: 'Face' },
    { winner: 'SkyKing_FR', loser: 'NetherFox', bet: 20000,  result: 'Pile' },
    { winner: 'MidasBed',   loser: 'CreeperZ',  bet: 75000,  result: 'Face' }
  ];

  function cloneInitialDuels() {
    return INITIAL_DUELS.map(d => ({ ...d }));
  }

  function cloneInitialHistory() {
    return INITIAL_HISTORY.map(h => ({ ...h }));
  }

  function randomRefreshedDuels(currentDuels, nextIdStart) {
    const kept = currentDuels.filter(d => d.isMine);
    const pool = [...INITIAL_DUELS, ...EXTRA_POOL]
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.max(4, 6 - kept.length))
      .map((d, i) => ({ ...d, id: nextIdStart + i }));
    return [...kept, ...pool];
  }

  // Reusable decelerating coin flip runner
  function runCoinFlipAnimation({ onTick, onDone, creatorSide }) {
    const winningSide = Math.random() < 0.5 ? 'Pile' : 'Face';
    const creatorWins = winningSide === creatorSide;
    const totalSteps = 16;
    let step = 0;
    let currentSide = Math.random() < 0.5 ? 'Pile' : 'Face';

    function nextTick() {
      step++;
      if (step < totalSteps) {
        currentSide = currentSide === 'Pile' ? 'Face' : 'Pile';
        onTick(currentSide, step, totalSteps);
        const delay = 65 + Math.pow(step, 1.65) * 6;
        setTimeout(nextTick, delay);
      } else {
        onTick(winningSide, totalSteps, totalSteps);
        setTimeout(() => {
          onDone({ winningSide, creatorWins });
        }, 180);
      }
    }
    nextTick();
  }

  // Bedrock Hover Tooltip controller
  function initTooltip() {
    let tip = document.getElementById('mc-tooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'mc-tooltip';
      document.body.appendChild(tip);
    }

    document.addEventListener('mousemove', (e) => {
      const target = e.target.closest('[data-tooltip-title]');
      if (!target) {
        tip.style.display = 'none';
        return;
      }
      const title = target.getAttribute('data-tooltip-title') || '';
      const lines = (target.getAttribute('data-tooltip-lines') || '').split('|').filter(Boolean);
      tip.innerHTML =
        `<div class="tt-title">${title}</div>` +
        lines.map(l => `<div class="tt-line">${l}</div>`).join('');
      tip.style.display = 'block';

      const pad = 14;
      let left = e.clientX + pad;
      let top = e.clientY + pad;
      const rect = tip.getBoundingClientRect();
      if (left + rect.width > window.innerWidth - 8) left = e.clientX - rect.width - pad;
      if (top + rect.height > window.innerHeight - 8) top = e.clientY - rect.height - pad;
      tip.style.left = Math.max(6, left) + 'px';
      tip.style.top = Math.max(6, top) + 'px';
    });

    document.addEventListener('mouseleave', () => {
      tip.style.display = 'none';
    });
  }

  return {
    formatCoins,
    formatShort,
    playerHeadSVG,
    coinSVG,
    ingotSVG,
    checkSVG,
    crossSVG,
    refreshSVG,
    cloneInitialDuels,
    cloneInitialHistory,
    randomRefreshedDuels,
    runCoinFlipAnimation,
    initTooltip
  };
})();
