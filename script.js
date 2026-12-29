const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

let currentTask = 0;
const completed = new Set();
let selectedAnswer = null;
let selectedLeft = null;
let matches = {};
let codeOrder = [];
let soundOn = true;
let audioContext = null;


const tasks = [
  // ==========================================
  // СИСТЕМА 01 · ПЕРЕПОЛОХ В МАСТЕРСКОЙ
  // ==========================================

  {
    zone: 'СИСТЕМА 01 · ПЕРЕПОЛОХ В МАСТЕРСКОЙ',
    station: 'Мастерская подарков',
    icon: '🎁',
    title: 'Кому достанется подарок?',
    type: 'choice',
    prompt: 'В мастерской приготовили четыре подарка: санки, книгу, мяч и куклу. Их получат Маша, Петя, Оля и Ваня. Каждый получит только один подарок.',
    code: 'Известно, что: \n Петя получил не книгу и не мяч. \n Ваня получил подарок, которым можно играть на улице, но это не санки. \n Оля не получила ни санки, ни куклу. \n Маша не получила книгу. \n \n Какой подарок достался Маше?',

    hint: '💡 Подсказка: сопоставь условия и исключай подарки, которые не подходят каждому из ребят.',
    options: [
      ['A', 'Кукла'],
      ['B', 'Мяч'],
      ['C', 'Книга'],
      ['D', 'Санки']
    ],
    answer: 'A',
    success: 'Верно! Маша получила куклу, Петя — санки, Ваня — мяч, а Оля — книгу.'
  },
  {
    zone: 'СИСТЕМА 01 · ПЕРЕПОЛОХ В МАСТЕРСКОЙ',
    station: 'Мастерская подарков',
    icon: '🎁',
    title: 'Продолжи снежную последовательность',
    type: 'choice',
    prompt: 'Эльф раскладывает снежинки по коробкам. В каждой следующей коробке на 2 снежинки больше, чем в предыдущей. Сколько снежинок должно быть в четвёртой коробке?',
    hint: '💡 Подсказка: найди, на сколько увеличивается каждое следующее число.',
    code: '2, 4, 6, ?',
    options: [
      ['A', '7'],
      ['B', '8'],
      ['C', '10'],
      ['D', '12']
    ],
    answer: 'B',
    success: 'Отлично! Последовательность продолжается числом 8.'
  },

  {
    zone: 'СИСТЕМА 01 · ПЕРЕПОЛОХ В МАСТЕРСКОЙ',
    station: 'Мастерская подарков',
    icon: '🎁',
    title: 'Пропуск в мастерскую',
    type: 'choice',
    prompt: 'Эльф может войти в мастерскую, только если температура ниже нуля. Что напечатает программа?',
    hint: '💡 Подсказка: проверь, выполняется ли условие temperature < 0.',
    code: 'temperature = -5\n\nif temperature < 0:\n    print("Можно войти!")\nelse:\n    print("Подожди!")',
    options: [
      ['A', 'Можно войти!'],
      ['B', 'Подожди!'],
      ['C', '-5'],
      ['D', 'Программа выдаст ошибку']
    ],
    answer: 'A',
    success: 'Верно! Температура ниже нуля, поэтому эльф проходит.'
  },

  // ==========================================
  // СИСТЕМА 02 · ЗАПУТАННЫЕ ОЛЕНЬИ СЛЕДЫ
  // ==========================================

  {
    zone: 'СИСТЕМА 02 · ЗАПУТАННЫЕ ОЛЕНЬИ СЛЕДЫ',
    station: 'Снежная тропа',
    icon: '🦌',
    title: 'Куда пришёл олень?',
    type: 'input',
    prompt: 'Олень начинает путь в клетке (1, 1). Первая цифра — номер строки, вторая — номер столбца. Он выполняет команды: вправо, вправо, вниз, влево, вниз. В какой клетке он окажется?',
    visual: `
<svg viewBox="0 0 360 370" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="38" y="35" width="280" height="280" rx="12"
        fill="#eaf4fb" stroke="#8baec5" stroke-width="2"/>

  <g stroke="#9bb9cb" stroke-width="2">
    <path d="M108 35 V315 M178 35 V315 M248 35 V315"/>
    <path d="M38 105 H318 M38 175 H318 M38 245 H318"/>
  </g>

  <g fill="#52758b" font-size="15" font-family="sans-serif" text-anchor="middle">
    <text x="73" y="25">1</text>
    <text x="143" y="25">2</text>
    <text x="213" y="25">3</text>
    <text x="283" y="25">4</text>
    <text x="23" y="75">1</text>
    <text x="23" y="145">2</text>
    <text x="23" y="215">3</text>
    <text x="23" y="285">4</text>
  </g>

  <rect x="40" y="37" width="66" height="66" rx="7"
        fill="#d5efdc" stroke="#55a875" stroke-width="2"/>

  <text x="73" y="85" font-size="39" text-anchor="middle">🦌</text>

  <text x="178" y="350" fill="#52758b" font-size="14"
        font-family="sans-serif" text-anchor="middle">
    Клеточное поле · старт (1, 1)
  </text>
</svg>`,
    hint: '💡 Подсказка: движение вправо увеличивает номер столбца, а движение вниз — номер строки. Выполняй команды по очереди.',
    code: 'Старт: (1, 1)\nКоманды: → → ↓ ← ↓',
    accepted: [
      '(3,2)',
      '3,2',
      '(3;2)',
      '3;2'
    ],
    success: 'Правильно! Олень добрался до клетки (3, 2).'
  },


  {
    zone: 'СИСТЕМА 05 · ЭЛЬФИЙСКАЯ МАСТЕРСКАЯ',
    station: 'Упаковочная',
    icon: '🎁',
    title: 'Какие подарки украсит эльф?',
    type: 'choice',
    prompt: 'Эльф раскладывает подарки по порядку. Он украшает звёздочкой каждый подарок, номер которого больше 2. На каких подарках появятся звёздочки?',
    visual: `
<svg viewBox="0 0 320 130" width="100%" xmlns="http://www.w3.org/2000/svg">
  <g font-family="sans-serif" text-anchor="middle" font-weight="bold">
    <g transform="translate(5,5)">
      <rect x="4" y="35" width="65" height="58" rx="5" fill="#c65b50"/>
      <rect x="0" y="29" width="73" height="13" rx="3" fill="#e58b70"/>
      <path d="M29 29 Q15 5 36 17 Q55 5 43 29" fill="none" stroke="#ffe0a0" stroke-width="5"/>
      <text x="36" y="82" font-size="17" fill="white">1</text>
    </g>
    <g transform="translate(85,5)">
      <rect x="4" y="35" width="65" height="58" rx="5" fill="#398a75"/>
      <rect x="0" y="29" width="73" height="13" rx="3" fill="#66b99a"/>
      <path d="M29 29 Q15 5 36 17 Q55 5 43 29" fill="none" stroke="#ffe0a0" stroke-width="5"/>
      <text x="36" y="82" font-size="17" fill="white">2</text>
    </g>
    <g transform="translate(165,5)">
      <rect x="4" y="35" width="65" height="58" rx="5" fill="#4775b7"/>
      <rect x="0" y="29" width="73" height="13" rx="3" fill="#79a5df"/>
      <path d="M29 29 Q15 5 36 17 Q55 5 43 29" fill="none" stroke="#ffe0a0" stroke-width="5"/>
      <text x="36" y="82" font-size="17" fill="white">3</text>
    </g>
    <g transform="translate(245,5)">
      <rect x="4" y="35" width="65" height="58" rx="5" fill="#a16bb2"/>
      <rect x="0" y="29" width="73" height="13" rx="3" fill="#c59bd2"/>
      <path d="M29 29 Q15 5 36 17 Q55 5 43 29" fill="none" stroke="#ffe0a0" stroke-width="5"/>
      <text x="36" y="82" font-size="17" fill="white">4</text>
    </g>
  </g>
</svg>`,
    hint: '💡 Подсказка: найди номера, которые больше двух.',
    options: [
      ['A', 'На первом и втором'],
      ['B', 'На втором и третьем'],
      ['C', 'На третьем и четвёртом'],
      ['D', 'На всех четырёх']
    ],
    answer: 'C',
    success: 'Верно! Только номера 3 и 4 больше двух, поэтому эльф украсит эти подарки.'
  },


  {
    zone: 'СИСТЕМА 02 · ЗАПУТАННЫЕ ОЛЕНЬИ СЛЕДЫ',
    station: 'Снежная тропа',
    icon: '🦌',
    title: 'Сколько раз пробежит олень?',
    type: 'choice',
    prompt: 'Олень делает по одному шагу на каждой итерации цикла. Сколько шагов он сделает?',
    hint: '💡 Подсказка: посмотри, какие числа перебирает функция range().',
    code: 'for step in range(1, 5):\n    print("Шаг!")',
    options: [
      ['A', '3'],
      ['B', '4'],
      ['C', '5'],
      ['D', '6']
    ],
    answer: 'B',
    success: 'Верно! Цикл выполнится четыре раза.'
  },

  // ==========================================
  // СИСТЕМА 03 · ЗАГАДКИ СНЕЖНОЙ ДЕРЕВНИ
  // ==========================================

  {
    zone: 'СИСТЕМА 07 · ЭЛЬФИЙСКИЙ КОМПЬЮТЕР',
    station: 'Центр управления',
    icon: '💻',
    title: 'Собери эльфийский код',
    type: 'match',
    prompt: 'Соедини каждую строку Python с подходящим продолжением, чтобы получились правильные команды.',
    hint: '💡 Подсказка: вспомни, как в Python проверяют условие, перебирают список и изменяют значение переменной.',
    left: [
      ['a', 'if temperature < 0:'],
      ['b', 'for gift in gifts:'],
      ['c', 'while snowballs > 0:'],
      ['d', 'if "ёлка" in decorations:']
    ],
    right: [
      ['1', 'snowballs -= 1'],
      ['2', 'print("На улице мороз!")'],
      ['3', 'print(gift)'],
      ['4', 'print("Ёлка украшена!")']
    ],
    answer: {
      a: '2',
      b: '3',
      c: '1',
      d: '4'
    },
    success: 'Отлично! Все строки нашли свои продолжения. Эльфийский код собран!'
  },

  {
    zone: 'СИСТЕМА 03 · ЗАГАДКИ СНЕЖНОЙ ДЕРЕВНИ',
    station: 'Снежная деревня',
    icon: '🏠',
    title: 'Секретное послание',
    type: 'input',
    prompt: 'Эльф спрятал слово в строке. Какое слово напечатает программа?',
    hint: '💡 Подсказка: вспомни, что первый символ строки имеет индекс 0. Срез [0:4] берёт символы с индексами 0, 1, 2 и 3.',
    code: 'message = "СНЕЖИНКА"\nprint(message[0:4])',
    accepted: [
      'СНЕЖ',
      '"СНЕЖ"',
      "'СНЕЖ'"
    ],
    success: 'Послание найдено! Ты правильно прочитал срез строки.'
  },

  {
    zone: 'СИСТЕМА 03 · ЗАГАДКИ СНЕЖНОЙ ДЕРЕВНИ',
    station: 'Снежная деревня',
    icon: '🏠',
    title: 'Пополнение мешка',
    type: 'choice',
    prompt: 'В мешке лежали два подарка. Эльф добавил ещё один. Сколько подарков теперь в списке?',
    hint: '💡 Подсказка: метод append() добавляет один элемент в конец списка.',
    code: 'gifts = ["шар", "звезда"]\ngifts.append("колокольчик")\nprint(len(gifts))',
    options: [
      ['A', '2'],
      ['B', '3'],
      ['C', '4'],
      ['D', 'Колокольчик']
    ],
    answer: 'B',
    success: 'Верно! Теперь в списке три подарка.'
  },

  // ==========================================
  // СИСТЕМА 04 · ЛЕДЯНОЙ ЛАБИРИНТ
  // ==========================================

  {
    zone: 'СИСТЕМА 04 · ЛЕДЯНОЙ ЛАБИРИНТ',
    station: 'Ледяной лабиринт',
    icon: '❄️',
    title: 'Снежный счётчик',
    type: 'input',
    prompt: 'Снеговик считает шаги до выхода из лабиринта. Какое число он напечатает после выполнения цикла?',
    hint: '💡 Подсказка: сначала steps равен 0. На каждом повторении цикла к нему прибавляется 1.',
    code: 'steps = 0\nwhile steps < 4:\n    steps += 1\n\nprint(steps)',
    accepted: ['4'],
    success: 'Правильно! Снеговик сделал четыре шага.'
  },

  {
    zone: 'СИСТЕМА 04 · ЛЕДЯНОЙ ЛАБИРИНТ',
    station: 'Ледяной лабиринт',
    icon: '❄️',
    title: 'Почини счётчик подарков',
    type: 'choice',
    prompt: 'Эльф хочет посчитать все подарки в списке. Но программа каждый раз заменяет старую сумму новой. Какую строку нужно поставить вместо total = gift?',
    hint: '💡 Подсказка: нужно не заменять сумму, а прибавлять к ней очередное число.',
    code: 'total = 0\nfor gift in [2, 3, 4]:\n    total = gift\nprint(total)',
    options: [
      ['A', 'total = 0'],
      ['B', 'total += gift'],
      ['C', 'total -= gift'],
      ['D', 'total == gift']
    ],
    answer: 'B',
    success: 'Отлично! Теперь программа накапливает сумму подарков.'
  },

  {
    zone: 'СИСТЕМА 04 · ЛЕДЯНОЙ ЛАБИРИНТ',
    station: 'Ледяной лабиринт',
    icon: '❄️',
    title: 'Ледяная проверка',
    type: 'choice',
    prompt: 'Что напечатает программа, если температура равна -3?',
    hint: '💡 Подсказка: отрицательное число меньше нуля.',
    code: 'temperature = -3\n\nif temperature < 0:\n    print("Лёд")\nelse:\n    print("Вода")',
    options: [
      ['A', 'Лёд'],
      ['B', 'Вода'],
      ['C', '-3'],
      ['D', 'Ничего']
    ],
    answer: 'A',
    success: 'Верно! При отрицательной температуре появляется лёд.'
  },

  // ==========================================
  // СИСТЕМА 05 · ПОСЛЕДНЯЯ ДОСТАВКА
  // ==========================================

  {
    zone: 'СИСТЕМА 05 · ПОСЛЕДНЯЯ ДОСТАВКА',
    station: 'Последняя доставка',
    icon: '🎅',
    title: 'Кому следующий подарок?',
    type: 'input',
    prompt: 'Дед Мороз подготовил список детей. Какое имя напечатает программа?',
    hint: '💡 Подсказка: индексация списка начинается с нуля. Индекс 2 — это третий элемент.',
    code: 'children = ["Аня", "Боря", "Вера", "Глеб"]\nprint(children[2])',
    accepted: [
      'Вера',
      '"Вера"',
      "'Вера'"
    ],
    success: 'Верно! Следующий подарок отправится Вере.'
  },

  {
    zone: 'СИСТЕМА 05 · ПОСЛЕДНЯЯ ДОСТАВКА',
    station: 'Последняя доставка',
    icon: '🎅',
    title: 'Подсчёт подарков',
    type: 'table',
    prompt: 'Эльф складывает количество подарков после каждой итерации цикла. Заполни таблицу: какое значение total получится после каждого прохода?',
    hint: '💡 Подсказка: начинаем с нуля. На каждом шаге прибавляем очередное число из списка.',
    code: 'total = 0\nfor gift in [2, 3, 4]:\n    total += gift\n    print(total)',
    rows: [
      'gift = 2',
      'gift = 3',
      'gift = 4'
    ],
    options: ['2', '3', '5', '6', '9'],
    answer: ['2', '5', '9'],
    success: 'Прекрасно! Все три итерации посчитаны правильно.'
  },

  {
    zone: 'СИСТЕМА 05 · ПОСЛЕДНЯЯ ДОСТАВКА',
    station: 'Последняя доставка',
    icon: '🎅',
    title: 'Собери программу доставки',
    type: 'build',
    prompt: 'Помоги Деду Морозу собрать программу, которая пройдёт по списку детей и выведет сообщение для каждого из них. Расставь блоки в правильном порядке.',
    hint: '💡 Подсказка: сначала создаём список, затем начинаем цикл for, а внутри цикла выводим имя текущего ребёнка.',
    blocks: [
      '    print("Подарок для", child)',
      'children = ["Аня", "Боря", "Вера"]',
      'for child in children:',
    ],
    answer: [1, 2, 0],
    success: 'Программа собрана! Каждый ребёнок получит свой подарок.'
  }
];


function beep(frequency = 520, duration = .12, wave = 'sine') {
  if (!soundOn) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = wave;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.05, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
    oscillator.connect(gain); gain.connect(audioContext.destination);
    oscillator.start(); oscillator.stop(audioContext.currentTime + duration);
  } catch (error) { /* Звук необязателен: квест работает и без Web Audio API. */ }
}
function successSound() { beep(660, .12); setTimeout(() => beep(880, .16), 120); setTimeout(() => beep(1100, .22), 240); }
function showToast(message) { const el = $('#toast'); el.textContent = message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2100); }
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])); }
function normalizeAnswer(value) { return String(value).trim().replace(/\s+/g, '').replace(/[“”‘’]/g, "'").toLowerCase(); }

function initialise() {
  buildTaskCards();
  $('#startBtn').addEventListener('click', () => { $('#story').scrollIntoView({ behavior: 'smooth' }); beep(500, .1); });
  $('#briefingBtn').addEventListener('click', () => {
    $('#story').classList.add('hidden'); $('#intro').classList.add('hidden'); $('#mission').classList.remove('hidden');
    renderTask(0); $('#mission').scrollIntoView({ behavior: 'smooth' }); beep(620, .15);
  });
  $('#soundToggle').addEventListener('click', event => {
    soundOn = !soundOn;
    event.currentTarget.textContent = soundOn ? '🔊 Звук' : '🔇 Без звука';
    event.currentTarget.setAttribute('aria-pressed', String(soundOn));
    if (soundOn) beep(700, .1);
  });
  $('#checkBtn').addEventListener('click', handleCheck);
  $('#restartBtn').addEventListener('click', () => {
    completed.clear(); $('#finale').classList.add('hidden'); $('#mission').classList.remove('hidden');
    updateProgress(); renderTask(0); $('#mission').scrollIntoView({ behavior: 'smooth' });
  });
  renderTask(0);
}

function buildTaskCards() {
  const grid = $('#questGrid');
  grid.innerHTML = tasks.map((task, index) => `
    <button class="quest-card ${index ? 'locked' : 'active'}" data-task="${index}" type="button">
      <span class="quest-number">${String(index + 1).padStart(2, '0')}</span>
      <span class="quest-emoji">${task.icon}</span>
      <b>${escapeHtml(task.title)}</b>
      <small>${escapeHtml(task.station)}</small>
      <span class="quest-status">${index ? '🔒 Закрыто' : 'Открыто →'}</span>
    </button>`).join('');
  $$('[data-task]').forEach(card => card.addEventListener('click', () => {
    const index = Number(card.dataset.task);
    const highestOpen = completed.size === 0 ? 0 : Math.max(...completed) + 1;
    if (index <= highestOpen || completed.has(index)) {
      renderTask(index); $('#taskPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else showToast('Сначала выполни предыдущее задание 🔒');
  }));
}

function updateProgress() {
  $('#progressLabel').textContent = `${completed.size} / ${tasks.length}`;
  $('#progressFill').style.width = `${completed.size / tasks.length * 100}%`;
  $('#fragmentCount').textContent = completed.size;
  $$('.quest-card').forEach((card, index) => {
    const highestOpen = completed.size === 0 ? 0 : Math.max(...completed) + 1;
    const isDone = completed.has(index);
    const isOpen = index <= highestOpen;
    card.classList.toggle('active', index === currentTask);
    card.classList.toggle('done', isDone);
    card.classList.toggle('locked', !isOpen && !isDone);
    card.querySelector('.quest-status').textContent = isDone ? '✓ Выполнено' : isOpen ? 'Открыто →' : '🔒 Закрыто';
  });
}

function renderTask(index) {
  currentTask = index;
  selectedAnswer = null; selectedLeft = null; matches = {}; codeOrder = [];
  const task = tasks[index];
  $('#taskKicker').textContent = `${task.zone} · ЗАДАНИЕ ${String(index + 1).padStart(2, '0')} / ${tasks.length}`;
  $('#taskTitle').textContent = task.title;
  $('#taskIcon').textContent = task.icon;
  $('#taskIntro').textContent = task.prompt;
  $('#taskHint').textContent = task.hint;
  $('#feedback').className = 'feedback'; $('#feedback').textContent = '';
  $('#checkBtn').disabled = false; $('#checkBtn').style.opacity = '1';
  $('#checkBtn').textContent = completed.has(index) ? (index === tasks.length - 1 ? 'Завершить миссию' : 'Следующее задание →') : 'Проверить ответ';
  const body = $('#taskBody'); body.innerHTML = '';
  if (task.code) body.insertAdjacentHTML('beforeend', `<pre class="code-line">${escapeHtml(task.code)}</pre>`);
  switch (task.type) {
    case 'choice': renderChoice(body, task); break;
    case 'input': renderInput(body, task); break;
    case 'match': renderMatch(body, task); break;
    case 'table': renderTable(body, task); break;
    case 'route': renderRoute(body); break;
    case 'build': renderBuild(body, task); break;
  }
  updateProgress();
}

function renderChoice(body, task) {
  // Вывод SVG-картинки, если она указана в задании
  if (task.visual) {
    body.insertAdjacentHTML(
      'beforeend',
      `<div class="task-visual">${task.visual}</div>`
    );
  }
  const options = task.options.map(([key, label]) => `<button class="option" data-answer="${key}" type="button"><span class="letter">${key}</span><span>${escapeHtml(label)}</span></button>`).join('');
  body.insertAdjacentHTML('beforeend', `<div class="answer-options">${options}</div>`);
  $$('[data-answer]').forEach(button => button.addEventListener('click', () => {
    $$('.option').forEach(option => option.classList.remove('selected'));
    button.classList.add('selected'); selectedAnswer = button.dataset.answer; beep(430, .07);
  }));

}

function renderInput(body) {
  const task = tasks[currentTask];

  // Показываем карту только в задании про расстояние до резиденции
  if (task.showRouteMap) {
    renderRouteMap(body);
  }

  if (task.visual) {
    body.insertAdjacentHTML(
      'beforeend',
      `<div class="task-visual">${task.visual}</div>`
    );
  }

  body.insertAdjacentHTML('beforeend', `
    <label class="answer-label" for="freeAnswer">Твой ответ</label>
    <input
      id="freeAnswer"
      class="answer-input"
      type="text"
      autocomplete="off"
      spellcheck="false"
      placeholder="Введи выражение или результат…"
    >
  `);
}

function renderMatch(body, task) {
  const right = [...task.right].sort(() => Math.random() - .5);

  body.insertAdjacentHTML('beforeend', `<div class="match-grid">
    <div class="match-col">
      ${task.left.map(([id, label]) => `
        <button class="match-item" type="button" data-left="${id}">
          <code>${escapeHtml(label)}</code>
          <span class="match-mark"></span>
        </button>
      `).join('')}
    </div>

    <div class="match-col">
      ${right.map(([id, label]) => `
        <button class="match-item" type="button" data-right="${id}">
          <span>${escapeHtml(label)}</span>
          <span class="match-mark"></span>
        </button>
      `).join('')}
    </div>
  </div>

  <p class="match-count">
    Выбрано пар: <b id="pairCount">0 / ${task.left.length}</b>.
    Нажми слева на структуру, затем справа на описание.
    Пару можно изменить.
  </p>`);

  const leftButtons = $$('[data-left]');
  const rightButtons = $$('[data-right]');

  // Цвет каждой пары
  const pairClasses = ['pair-0', 'pair-1', 'pair-2', 'pair-3'];

  // Обновление внешнего вида карточек
  function updateMatchVisuals() {
    leftButtons.forEach((item, index) => {
      const rightId = matches[item.dataset.left];
      const mark = item.querySelector('.match-mark');

      pairClasses.forEach(cls => item.classList.remove(cls));

      item.classList.toggle('chosen', item.dataset.left === selectedLeft);
      item.classList.toggle('paired', rightId !== undefined);

      mark.textContent = rightId !== undefined ? '✓' : '';

      if (rightId !== undefined) {
        item.classList.add(pairClasses[index % pairClasses.length]);
      }
    });

    rightButtons.forEach(item => {
      const leftIndex = task.left.findIndex(
        ([leftId]) => matches[leftId] === item.dataset.right
      );

      const mark = item.querySelector('.match-mark');

      pairClasses.forEach(cls => item.classList.remove(cls));

      item.classList.toggle('paired', leftIndex !== -1);
      mark.textContent = leftIndex !== -1 ? '✓' : '';

      if (leftIndex !== -1) {
        item.classList.add(pairClasses[leftIndex % pairClasses.length]);
      }
    });

    $('#pairCount').textContent =
      `${Object.keys(matches).length} / ${task.left.length}`;
  }

  // Выбор структуры слева
  leftButtons.forEach(button => {
    button.addEventListener('click', () => {
      selectedLeft = button.dataset.left;

      updateMatchVisuals();
      beep(430, .06);
    });
  });

  // Выбор описания справа
  rightButtons.forEach(button => {
    button.addEventListener('click', () => {
      if (selectedLeft === null) {
        showToast('Сначала выбери структуру слева');
        return;
      }

      // Убираем прежнюю связь, если это описание уже выбрано
      for (const [leftId, rightId] of Object.entries(matches)) {
        if (rightId === button.dataset.right && leftId !== selectedLeft) {
          delete matches[leftId];
        }
      }

      matches[selectedLeft] = button.dataset.right;
      selectedLeft = null;

      updateMatchVisuals();
      beep(520, .07);
    });
  });

  updateMatchVisuals();
}


function renderTable(body, task) {
  const rows = task.rows.map((label, index) => `<tr><td>${escapeHtml(label)}</td><td><select class="table-answer" data-row="${index}"><option value="">Выбери…</option>${task.options.map(option => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`).join('')}</select></td></tr>`).join('');
  body.insertAdjacentHTML('beforeend', `<div class="table-wrap"><table><thead><tr><th>Итерация</th><th>Значение total после выполнения цикла</th></tr></thead><tbody>${rows}</tbody></table></div>`);
}

function renderRouteMap(body) {
  body.insertAdjacentHTML('beforeend', `
    <svg class="route-map"
         viewBox="0 0 845 370"
         role="img"
         aria-label="Карта новогодних станций и дорог">

      <g class="edges">
        <line class="edge" x1="155" y1="160" x2="220" y2="110"/>
        <line class="edge" x1="155" y1="200" x2="220" y2="260"/>
        <line class="edge" x1="360" y1="85" x2="460" y2="85"/>
        <line class="edge" x1="360" y1="105" x2="460" y2="265"/>
        <line class="edge" x1="360" y1="285" x2="460" y2="285"/>
        <line class="edge" x1="600" y1="105" x2="680" y2="160"/>
        <line class="edge" x1="600" y1="265" x2="680" y2="200"/>
        <line class="edge" x1="290" y1="115" x2="290" y2="255"
              stroke-dasharray="5 6"/>
      </g>

      <g class="distance-labels">
        <text x="177" y="126">4 км</text>
        <text x="177" y="237">2 км</text>
        <text x="410" y="70">3 км</text>
        <text x="390" y="185">7 км</text>
        <text x="410" y="273">2 км</text>
        <text x="635" y="125">5 км</text>
        <text x="635" y="246">3 км</text>
        <text x="302" y="188">6 км</text>
      </g>

      <rect class="node start" x="25" y="150" width="130" height="60" rx="12"/>
      <rect class="node" x="220" y="55" width="140" height="60" rx="12"/>
      <rect class="node" x="220" y="255" width="140" height="60" rx="12"/>
      <rect class="node" x="460" y="55" width="140" height="60" rx="12"/>
      <rect class="node" x="460" y="255" width="140" height="60" rx="12"/>
      <rect class="node end" x="680" y="150" width="140" height="60" rx="12"/>

      <g class="station-label" text-anchor="middle" dominant-baseline="middle">
        <text x="90" y="180">
          <tspan x="90" dy="-7">Почта Деда</tspan>
          <tspan x="90" dy="15">Мороза</tspan>
        </text>
        <text x="290" y="85">
          <tspan x="290" dy="-7">Ёлочная</tspan>
          <tspan x="290" dy="15">площадь</tspan>
        </text>
        <text x="290" y="285">
          <tspan x="290" dy="-7">Снежный</tspan>
          <tspan x="290" dy="15">мост</tspan>
        </text>
        <text x="530" y="85">
          <tspan x="530" dy="-7">Мастерская</tspan>
          <tspan x="530" dy="15">эльфов</tspan>
        </text>
        <text x="530" y="285">
          <tspan x="530" dy="-7">Ледяной</tspan>
          <tspan x="530" dy="15">порт</tspan>
        </text>
        <text x="750" y="180">
          <tspan x="750" dy="-7">Резиденция</tspan>
          <tspan x="750" dy="15">Деда Мороза</tspan>
        </text>
      </g>
    </svg>

    <p class="graph-note">
      ❄️ Все дороги двусторонние. Расстояния указаны в километрах.
    </p>
  `);
}

function renderRoute(body) {
  renderRouteMap(body);
  const task = tasks[currentTask];

  if (task.type === 'route') {
    body.insertAdjacentHTML('beforeend', `
      <div class="route-options">

        <button class="route-choice"
                data-route="ABDF"
                type="button">
          🎄 Почта Деда Мороза →
          Ёлочная площадь →
          Мастерская эльфов →
          Резиденция Деда Мороза
        </button>

        <button class="route-choice"
                data-route="ACEF"
                type="button">
          ❄️ Почта Деда Мороза →
          Снежный мост →
          Ледяной порт →
          Резиденция Деда Мороза
        </button>

        <button class="route-choice"
                data-route="ABEF"
                type="button">
          🎁 Почта Деда Мороза →
          Ёлочная площадь →
          Ледяной порт →
          Резиденция Деда Мороза
        </button>

        <button class="route-choice"
                data-route="ACBDF"
                type="button">
          ⛄ Почта Деда Мороза →
          Снежный мост →
          Ёлочная площадь →
          Мастерская эльфов →
          Резиденция Деда Мороза
        </button>

      </div>
    `);

    $$('.route-choice').forEach(button => {
      button.addEventListener('click', () => {
        $$('.route-choice').forEach(item =>
          item.classList.remove('selected')
        );

        button.classList.add('selected');
        selectedAnswer = button.dataset.route;
        beep(430, .07);
      });
    });
  }
}

function renderBuild(body, task) {
  body.insertAdjacentHTML('beforeend', `<p class="build-instruction">Нажимай на блоки в нужном порядке. Чтобы убрать блок, нажми на него в поле программы.</p>
    <div class="code-builder" id="codeBank">${task.blocks.map((block, index) => `<button class="code-chip" data-chip="${index}" type="button">${escapeHtml(block)}</button>`).join('')}</div>
    <div class="code-output" id="codeOutput"><span class="placeholder">Твоя программа появится здесь…</span></div>`);
  $$('[data-chip]').forEach(button => button.addEventListener('click', () => {
    const index = Number(button.dataset.chip); if (codeOrder.includes(index)) return;
    codeOrder.push(index); renderCodeOrder(task); beep(460, .06);
  }));
}
function renderCodeOrder(task) {
  const output = $('#codeOutput');
  output.innerHTML = codeOrder.length ? codeOrder.map(index => `<button class="code-chip" data-remove="${index}" type="button">${escapeHtml(task.blocks[index])} ✕</button>`).join('') : '<span class="placeholder">Твоя программа появится здесь…</span>';
  $$('[data-remove]').forEach(button => button.addEventListener('click', () => {
    codeOrder = codeOrder.filter(index => index !== Number(button.dataset.remove)); renderCodeOrder(task);
  }));
}

function isCorrect(task) {
  if (task.type === 'choice') return selectedAnswer === task.answer;
  if (task.type === 'input') return task.accepted.some(answer => normalizeAnswer(answer) === normalizeAnswer($('#freeAnswer').value));
  if (task.type === 'match') return Object.keys(matches).length === task.left.length && Object.entries(task.answer).every(([left, right]) => matches[left] === right);
  if (task.type === 'table') return $$('.table-answer').every((select, index) => select.value === task.answer[index]);
  if (task.type === 'route') return selectedAnswer === task.answer;
  if (task.type === 'build') return codeOrder.join(',') === task.answer.join(',');
  return false;
}

function handleCheck() {
  if (completed.has(currentTask)) {
    if (currentTask === tasks.length - 1) showFinale();
    else { renderTask(currentTask + 1); $('#taskPanel').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    return;
  }
  const task = tasks[currentTask];
  if (isCorrect(task)) {
    completed.add(currentTask);
    const feedback = $('#feedback'); feedback.textContent = `✓ ${task.success}`; feedback.className = 'feedback good';
    successSound(); updateProgress(); confetti();
    $('#checkBtn').textContent = currentTask === tasks.length - 1 ? 'Завершить миссию' : 'Следующее задание →';
    showToast('Задание выполнено! +1 снежинка ❄️');
  } else {
    const feedback = $('#feedback');
    feedback.textContent = 'Пока не принято. Проверь рассуждение и попробуй ещё раз. Правильный ответ не раскрываем.';
    feedback.className = 'feedback bad'; beep(180, .2, 'triangle');
  }
}

function confetti() {
  const layer = $('#confettiLayer');
  for (let index = 0; index < 24; index += 1) {
    const piece = document.createElement('span'); piece.className = 'confetti';
    piece.textContent = ['❄', '✦', '🎉', '✨'][Math.floor(Math.random() * 4)];
    piece.style.left = `${Math.random() * 100}%`; piece.style.animationDelay = `${Math.random() * .7}s`;
    layer.appendChild(piece); setTimeout(() => piece.remove(), 3500);
  }
}
function showFinale() {
  $('#mission').classList.add('hidden'); $('#finale').classList.remove('hidden');
  $('#finalScore').textContent = `${completed.size}/${tasks.length}`;
  $('#finale').scrollIntoView({ behavior: 'smooth' }); confetti(); successSound();
}

initialise();
