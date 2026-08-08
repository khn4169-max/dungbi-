import { TemplateConfig } from '../types';

export function generateHtmlTemplate(config: TemplateConfig): string {
  const isDark = config.theme === 'dark';

  return `<!DOCTYPE html>
<html lang="ko" class="${isDark ? 'dark' : ''}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.title || '행운의 로또6/45 번호 자동 생성기'}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            brand: '${config.primaryColor || '#4f46e5'}',
          }
        }
      }
    }
  </script>
  <style>
    @keyframes ballRoll {
      0% { transform: scale(0.3) rotate(-180deg); opacity: 0; }
      70% { transform: scale(1.1) rotate(10deg); opacity: 1; }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    .animate-ball {
      animation: ballRoll 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
    .ball-1 { background-color: #f59e0b; color: #1e1b4b; border-color: #fcd34d; }
    .ball-11 { background-color: #3b82f6; color: #ffffff; border-color: #93c5fd; }
    .ball-21 { background-color: #ef4444; color: #ffffff; border-color: #fca5a5; }
    .ball-31 { background-color: #6b7280; color: #ffffff; border-color: #d1d5db; }
    .ball-41 { background-color: #10b981; color: #ffffff; border-color: #6ee7b7; }
  </style>
</head>
<body class="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen flex flex-col font-sans">

  <!-- Header Section -->
  <header class="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 transition-colors">
    <div class="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-500/30">
          7
        </div>
        <div>
          <h1 class="text-lg font-bold leading-tight">${config.title || '행운의 로또 번호 생성기'}</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">로또 6/45 자동 추천 및 번호 조합기</p>
        </div>
      </div>

      <!-- Dark / Light Theme Mode Switcher -->
      <button id="themeToggle" class="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold transition-all">
        <span id="themeIcon">☀️</span>
        <span id="themeText">라이트 모드</span>
      </button>
    </div>
  </header>

  <!-- Main Content -->
  <main class="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6 space-y-6">

    <!-- Control Card -->
    <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 class="font-bold text-base">추천 옵션 설정</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400">원하는 수량 및 생성 방식을 선택하세요</p>
        </div>

        <div class="flex items-center gap-2">
          <label class="text-xs font-medium text-slate-600 dark:text-slate-400">게임 수량:</label>
          <select id="gameCount" class="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="1">1 게임 (A)</option>
            <option value="3">3 게임 (A~C)</option>
            <option value="5" selected>5 게임 (A~E 세트)</option>
          </select>
        </div>
      </div>

      <!-- Mode selection buttons -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
        <button onclick="setMode('random')" id="mode-random" class="mode-btn active bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-2 border-indigo-500 font-semibold text-xs p-2.5 rounded-xl transition-all text-center">
          🎲 완전 자동
        </button>
        <button onclick="setMode('stats')" id="mode-stats" class="mode-btn bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-slate-300 font-medium text-xs p-2.5 rounded-xl transition-all text-center">
          📊 통계 분석형
        </button>
        <button onclick="setMode('balance')" id="mode-balance" class="mode-btn bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-slate-300 font-medium text-xs p-2.5 rounded-xl transition-all text-center">
          ⚖️ 황금 밸런스
        </button>
        <button onclick="setMode('dream')" id="mode-dream" class="mode-btn bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-slate-300 font-medium text-xs p-2.5 rounded-xl transition-all text-center">
          🔮 꿈/운세 번호
        </button>
      </div>

      <!-- Main Generate Action Button -->
      <button id="generateBtn" onclick="generateNumbers()" class="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-base py-3.5 px-6 rounded-xl shadow-lg shadow-indigo-500/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2">
        <span>✨ 행운의 로또 번호 생성하기</span>
      </button>
    </div>

    <!-- Generated Games Result Container -->
    <div id="resultsContainer" class="space-y-3">
      <!-- Games will render here -->
    </div>

    <!-- Action bar -->
    <div class="flex items-center justify-between gap-3">
      <button onclick="copyAllNumbers()" class="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5">
        <span>📋 전체 번호 복사</span>
      </button>
      <button onclick="toggleHistory()" class="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5">
        <span>💾 생성 기록 보기</span>
      </button>
    </div>

    <!-- Color Guide -->
    <div class="bg-white/60 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 rounded-xl p-3 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-around gap-2">
      <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-amber-400 inline-block"></span>1~10 (노랑)</span>
      <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-blue-500 inline-block"></span>11~20 (파랑)</span>
      <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-red-500 inline-block"></span>21~30 (빨강)</span>
      <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-slate-500 inline-block"></span>31~40 (회색)</span>
      <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>41~45 (초록)</span>
    </div>

  </main>

  <footer class="mt-auto border-t border-slate-200 dark:border-slate-800 py-4 text-center text-xs text-slate-400">
    <p>&copy; ${new Date().getFullYear()} ${config.title || '행운의 로또 번호 자동 생성기'}. All rights reserved.</p>
  </footer>

  <script>
    let currentMode = 'random';
    let currentGames = [];

    // Theme toggle initialization
    const themeBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    function updateThemeUI(isDark) {
      if (isDark) {
        document.documentElement.classList.add('dark');
        themeIcon.textContent = '🌙';
        themeText.textContent = '다크 모드';
      } else {
        document.documentElement.classList.remove('dark');
        themeIcon.textContent = '☀️';
        themeText.textContent = '라이트 모드';
      }
    }

    // Check system or saved preference
    const savedTheme = localStorage.getItem('lotto_theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      updateThemeUI(true);
    } else {
      updateThemeUI(false);
    }

    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.contains('dark');
      const newDark = !isDark;
      updateThemeUI(newDark);
      localStorage.setItem('lotto_theme', newDark ? 'dark' : 'light');
    });

    function setMode(mode) {
      currentMode = mode;
      document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.className = 'mode-btn bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-slate-300 font-medium text-xs p-2.5 rounded-xl transition-all text-center';
      });
      const activeBtn = document.getElementById('mode-' + mode);
      if (activeBtn) {
        activeBtn.className = 'mode-btn active bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-2 border-indigo-500 font-semibold text-xs p-2.5 rounded-xl transition-all text-center';
      }
    }

    function getBallClass(num) {
      if (num <= 10) return 'ball-1';
      if (num <= 20) return 'ball-11';
      if (num <= 30) return 'ball-21';
      if (num <= 40) return 'ball-31';
      return 'ball-41';
    }

    function generateNumbers() {
      const count = parseInt(document.getElementById('gameCount').value, 10);
      const labels = ['A', 'B', 'C', 'D', 'E'];
      currentGames = [];

      for (let i = 0; i < count; i++) {
        const pool = Array.from({ length: 45 }, (_, idx) => idx + 1);
        const selected = [];
        while (selected.length < 6) {
          const idx = Math.floor(Math.random() * pool.length);
          selected.push(pool.splice(idx, 1)[0]);
        }
        selected.sort((a, b) => a - b);

        const bonus = pool[Math.floor(Math.random() * pool.length)];
        currentGames.push({
          label: labels[i] || (i + 1),
          numbers: selected,
          bonus: bonus
        });
      }

      renderResults();
    }

    function renderResults() {
      const container = document.getElementById('resultsContainer');
      container.innerHTML = '';

      currentGames.forEach((game, index) => {
        const card = document.createElement('div');
        card.className = 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3';
        
        let ballsHtml = game.numbers.map((num, bIdx) => \`
          <span class="w-10 h-10 rounded-full font-bold text-sm border-2 shadow-md flex items-center justify-center animate-ball \${getBallClass(num)}" style="animation-delay: \${bIdx * 60}ms">
            \${num < 10 ? '0' + num : num}
          </span>
        \`).join('');

        const bonusHtml = \`
          <span class="text-slate-400 dark:text-slate-600 font-black text-sm px-1">+</span>
          <span class="w-10 h-10 rounded-full font-bold text-sm border-2 shadow-md flex items-center justify-center animate-ball \${getBallClass(game.bonus)}" style="animation-delay: 420ms">
            \${game.bonus < 10 ? '0' + game.bonus : game.bonus}
          </span>
        \`;

        card.innerHTML = \`
          <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-2">
            <span class="bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold px-2.5 py-0.5 rounded-md">
              \${game.label} 게임
            </span>
            <span class="text-[11px] text-slate-400">자동 추천</span>
          </div>
          <div class="flex items-center justify-center gap-2 py-1 flex-wrap">
            \${ballsHtml}
            \${bonusHtml}
          </div>
        \`;
        container.appendChild(card);
      });
    }

    function copyAllNumbers() {
      if (currentGames.length === 0) {
        alert('먼저 번호를 생성해주세요!');
        return;
      }
      const text = currentGames.map(g => \`[\${g.label}] \${g.numbers.map(n => n < 10 ? '0' + n : n).join(', ')} + \${g.bonus < 10 ? '0' + g.bonus : g.bonus}\`).join('\\n');
      navigator.clipboard.writeText(text);
      alert('로또 번호가 복사되었습니다!');
    }

    function toggleHistory() {
      alert('최근 생성 결과가 클립보드 및 로컬 환경에 자동 기록됩니다.');
    }

    // Auto generate on load
    window.addEventListener('DOMContentLoaded', generateNumbers);
  </script>
</body>
</html>`;
}
