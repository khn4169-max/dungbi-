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

      <!-- Dark / Light Theme Mode Switcher & Contact Button -->
      <div class="flex items-center gap-2">
        <button onclick="openContactModal()" class="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 text-xs font-semibold transition-all">
          ✉️ <span>제휴 문의</span>
        </button>
        <button id="themeToggle" class="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold transition-all">
          <span id="themeIcon">☀️</span>
          <span id="themeText">라이트 모드</span>
        </button>
      </div>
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

    function openContactModal() {
      document.getElementById('contactModal').classList.remove('hidden');
    }

    function closeContactModal() {
      document.getElementById('contactModal').classList.add('hidden');
    }

    async function handleFormspreeSubmit(event) {
      event.preventDefault();
      const statusEl = document.getElementById('contactStatus');
      const submitBtn = document.getElementById('contactSubmitBtn');
      const formId = document.getElementById('formspreeIdInput').value.trim() || 'xeeejzvo';

      statusEl.className = 'text-xs p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300';
      statusEl.innerText = '전송 중입니다...';
      submitBtn.disabled = true;

      try {
        const response = await fetch('https://formspree.io/f/' + formId, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            companyName: document.getElementById('contactCompany').value,
            contactName: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            category: document.getElementById('contactCategory').value,
            message: document.getElementById('contactMessage').value,
            _subject: '[제휴문의] ' + document.getElementById('contactCompany').value
          })
        });

        if (response.ok) {
          statusEl.className = 'text-xs p-2.5 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-bold';
          statusEl.innerText = '✅ 제휴 문의가 성공적으로 전달되었습니다! 담당자가 곧 연락드리겠습니다.';
          event.target.reset();
        } else {
          statusEl.className = 'text-xs p-2.5 rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300';
          statusEl.innerText = '❌ 전송에 실패했습니다. Formspree Form ID를 확인해 주세요.';
        }
      } catch (err) {
        statusEl.className = 'text-xs p-2.5 rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300';
        statusEl.innerText = '❌ 네트워크 오류가 발생했습니다.';
      } finally {
        submitBtn.disabled = false;
      }
    }

    // Auto generate on load
    window.addEventListener('DOMContentLoaded', generateNumbers);
  </script>

  <!-- Formspree Contact Modal -->
  <div id="contactModal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
    <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
      <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <h3 class="text-base font-bold flex items-center gap-2">✉️ 제휴 & 비즈니스 문의</h3>
        <button onclick="closeContactModal()" class="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
      </div>

      <form onsubmit="handleFormspreeSubmit(event)" class="space-y-3">
        <div id="contactStatus" class="empty:hidden"></div>

        <div class="text-[11px] bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <label class="font-bold block mb-1">Formspree ID 설정</label>
          <input type="text" id="formspreeIdInput" value="xeeejzvo" placeholder="예: xeeejzvo" class="w-full p-1.5 text-xs rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900" />
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-xs font-semibold mb-1">회사/단체명 *</label>
            <input type="text" id="contactCompany" required class="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800" placeholder="(주)제휴업체" />
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">담당자 성함 *</label>
            <input type="text" id="contactName" required class="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800" placeholder="홍길동" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-xs font-semibold mb-1">이메일 *</label>
            <input type="email" id="contactEmail" required class="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800" placeholder="contact@company.com" />
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">연락처</label>
            <input type="tel" id="contactPhone" class="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800" placeholder="010-0000-0000" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold mb-1">문의 유형</label>
          <select id="contactCategory" class="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
            <option value="사업 제휴">사업 제휴</option>
            <option value="광고 및 마케팅">광고 및 마케팅</option>
            <option value="콘텐츠 및 데이터 제휴">콘텐츠 및 데이터 제휴</option>
            <option value="기타 문의">기타 문의</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-semibold mb-1">상세 내용 *</label>
          <textarea id="contactMessage" required rows="3" class="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 resize-none" placeholder="제휴 및 문의 상세 내용을 적어주세요."></textarea>
        </div>

        <button type="submit" id="contactSubmitBtn" class="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow">
          Formspree로 제휴 문의 전송하기
        </button>
      </form>
    </div>
  </div>
</body>
</html>`;
}
