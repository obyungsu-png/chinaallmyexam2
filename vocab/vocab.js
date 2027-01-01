/* ====== CSCA 단어 ======
   1) 단어 출제 도구 (학습센터) : 영역별 · 모의고사별 단어를 골라 시험 · 시험지 · 단어장 · 따라 쓰기   → openVocabTool()
   2) Vocabulary 단어장 (모의고사 연습 모드의 '단어') : 그 모의고사에 나온 단어                        → openMockVocab()
   단어는 data/vocab.js 에 있다. 틀린 단어 기록은 이 브라우저에만 저장된다. */
(function () {
  const WRONG_KEY = 'vocab.wrong.v1';
  const LANG = { zh: '中文', en: 'English' };
  const FIELD = { ko: '한글 뜻', py: '병음', en: '영어', def: '영영 풀이', zh: '중국어', sent: '시험 속 문장' };
  /* 문제 유형 : [보여 주는 것, 답하는 것] */
  const KINDS = {
    zh: { zk: ['zh', 'ko'], kz: ['ko', 'zh'], zp: ['zh', 'py'], ze: ['zh', 'en'] },
    en: { ek: ['en', 'ko'], ke: ['ko', 'en'], de: ['def', 'en'], ez: ['en', 'zh'] },
  };
  const KIND_NAME = { zk: ['중국어', '한글 뜻'], kz: ['한글 뜻', '중국어'], zp: ['중국어', '병음'], ze: ['중국어', '영어'], ek: ['영어', '한글 뜻'], ke: ['한글 뜻', '영어'], de: ['영영 풀이', '영어'], ez: ['영어', '중국어'] };
  const COLS = { zh: ['ko', 'en', 'sent'], en: ['ko', 'def', 'zh'] };
  const HAN = /\p{Script=Han}/u;
  const hanOf = s => [...String(s)].filter(c => HAN.test(c));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const key = (w, lang) => lang + ':' + (lang === 'en' ? w.en.toLowerCase() : w.zh);
  const head = (w, lang) => lang === 'en' ? w.en : w.zh;

  /* ---------- 단어 자료 ---------- */
  let AREAS = [], ALL = [], loading = null;
  function addScript(src) {
    return new Promise((ok, fail) => {
      const el = document.createElement('script');
      el.src = src; el.onload = ok; el.onerror = () => { el.remove(); fail(new Error(src)); };
      document.head.appendChild(el);
    });
  }
  function load() {
    if (!loading) loading = Promise.all([addScript('data/vocab.js'), addScript('data/words.js').catch(() => {})]).then(() => {
      const areas = []; let area, unit;
      String(window.VOCAB || '').trim().split('\n').forEach(l => {
        l = l.trim();
        if (!l) return;
        if (l[0] === '@') { const k = l.indexOf(' '); areas.push(area = { id: l.slice(1, k), name: l.slice(k + 1), units: [] }); return; }
        if (l[0] === '#') { area.units.push(unit = { t: l.slice(1), words: [] }); return; }
        const [zh, py, ko, en, def] = l.split('|');
        if (zh && ko) unit.words.push({ zh, py: py || '', ko, en: en || '', def: def || '', area: area.id });
      });
      AREAS = areas; ALL = areas.flatMap(a => a.units.flatMap(u => u.words));
      // data/words.js 에 따로 적어 둔 단어는 모의고사 단어장에서만 함께 쓴다
      const has = new Set(ALL.map(w => w.zh));
      String(window.MOCK_WORDS || '').trim().split('\n').forEach(l => {
        const p = l.trim().split('|');
        if (p.length === 3 && !has.has(p[0])) ALL.push({ zh: p[0], py: p[1], ko: p[2], en: '', def: '', area: 'extra' });
      });
    }).catch(e => { loading = null; throw e; });
    return loading;
  }

  /* ---------- 모의고사에서 단어 찾기 ---------- */
  const TEST_AREA = t => String(t.cat || '').split(':')[1] || '';
  const EN_SKIP = new Set(['if', 'then', 'let', 'find', 'must', 'possible', 'add', 'keep', 'judge']);
  const IRREGULAR = { focus: ['foci'], vertex: ['vertices'], 'at rest': [], 'do work': ['work done', 'does work', 'doing work'], 'distance traveled': ['distance', 'distance travelled'], 'center of a circle': ['center'], 'least positive period': ['minimum positive period'], 'elementary substance': ['element'], 'gas collection bottle': ['gas jar'], 'ammeter': [], 'double displacement reaction': ['double-displacement reaction'], 'in series': [], 'inclined plane': ['incline'], 'resistance': ['resistor'], 'electric charge': ['charge'], 'electric current': ['current'], 'light ray': ['ray'], 'gravitational potential energy': ['potential energy'], 'induced emf': ['induced electromotive force'], 'electromotive force': ['EMF'], 'symmetry': ['symmetric'], 'water displacement': ['displacement of water'], 'silver-mirror reaction': ['silver mirror reaction'], 'incorrect': ['wrong'], 'straight line': ['line'], 'equilibrium shift': ['shifts the equilibrium', 'the equilibrium shifts'], 'intersection point': ['point of intersection'], 'coexist in large amounts': ['coexist'] };
  function formsOf(en) {
    const b = en.replace(/\s*\([^)]*\)/g, '').trim(), out = [b, b + 's', b + 'es'];
    if (/[^aeiou]y$/.test(b)) out.push(b.slice(0, -1) + 'ies', b.slice(0, -1) + 'ied');
    if (/e$/.test(b)) out.push(b + 'd', b.slice(0, -1) + 'ing'); else out.push(b + 'ed', b + 'ing');
    return out.concat(IRREGULAR[b] || IRREGULAR[b.toLowerCase()] || []).map(s => s.toLowerCase());
  }
  const finders = {};
  function finder(lang, area) {
    const k = lang + area;
    if (finders[k]) return finders[k];
    const rank = w => w.area === area ? 0 : w.area === 'exam' ? 1 : 2;
    const list = ALL.slice().sort((a, b) => rank(a) - rank(b)), map = new Map();
    list.forEach(w => {
      if (lang === 'zh') { if (!map.has(w.zh)) map.set(w.zh, w); return; }
      // 영어는 영영 풀이가 있는 과목 용어만. 다른 과목의 짧은 말은 뜻이 달라질 수 있어 뺀다
      if (!w.en || !w.def || (rank(w) === 2 && w.en.length < 7)) return;
      formsOf(w.en).forEach(f => { if (!EN_SKIP.has(f) && !map.has(f) && !(f === 'distance' && area !== 'phys')) map.set(f, w); });
    });
    const re = lang === 'en' ? new RegExp('\\b(?:' + Array.from(map.keys()).sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\w])', 'gi') : null;
    return finders[k] = { map, re, max: lang === 'zh' ? Math.max(...Array.from(map.keys(), s => s.length)) : 0 };
  }
  const ONE_OK = { chem: '铁铜苯碱盐', phys: '力', math: '幂' };   // 한 글자여도 그 과목에서는 낱말인 것
  function scan(text, lang, area, hit, whole) {
    const f = finder(lang, area);
    if (lang === 'en') { for (const m of text.matchAll(f.re)) hit(f.map.get(m[0].toLowerCase()), m.index, m[0].length); return; }
    for (let i = 0; i < text.length; i++) {
      for (let n = Math.min(f.max, text.length - i); n > 0; n--) {
        const s = text.slice(i, i + n), w = f.map.get(s);
        if (!w || (n === 1 && !(whole && text.length === 1) && !(ONE_OK[area] || '').includes(s))) continue;
        hit(w, i, n); i += n - 1; break;
      }
    }
  }
  function mark(text, at, n) {
    const a = Math.max(0, at - 34), b = Math.min(text.length, at + n + 44);
    return (a ? '…' : '') + esc(text.slice(a, at)) + '<mark>' + esc(text.slice(at, at + n)) + '</mark>' + esc(text.slice(at + n, b)) + (b < text.length ? '…' : '');
  }
  /* 나온 순서대로. 발음을 묻는 문제는 답하기 전에 그 단어의 병음을 가린다 */
  function wordsOfQuestions(test, qs, lang, ansOf) {
    const out = new Map(), area = TEST_AREA(test);
    qs.forEach((q, k) => {
      const ask = ansOf && ansOf(q) === undefined && /读音|拼音|注音|读作/.test(mockText(q.stem));
      const add = (text, whole) => scan(text, lang, area, (w, at, n) => {
        const old = out.get(w);
        if (!old) out.set(w, { ...w, no: Number(q.no) || k + 1, sent: mark(text, at, n), hidePy: ask });
        else if (ask) old.hidePy = true;
      }, whole);
      add(mockText(mockStem(q, lang)));
      mockChoices(q, lang).map(mockText).forEach(c => add(c, true));
    });
    return Array.from(out.values());
  }
  const testCache = {};
  const wordsOfTest = (t, lang) => testCache[t.id + lang] || (testCache[t.id + lang] = wordsOfQuestions(t, mockQuestions(t.id), lang));

  /* ---------- 틀린 단어 · 발음 ---------- */
  function wrongAll() { try { return JSON.parse(localStorage.getItem(WRONG_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function wrongSave(o) { try { localStorage.setItem(WRONG_KEY, JSON.stringify(o)); } catch (e) { /* 저장 불가 브라우저 */ } }
  function wrongAdd(w, lang) { const o = wrongAll(), k = key(w, lang); o[k] = (o[k] || 0) + 1; wrongSave(o); }
  function say(text, lang) {
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(text.replace(/\([^)]*\)/g, ''));
    u.lang = lang === 'en' ? 'en-US' : 'zh-CN'; u.rate = 0.85;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }

  /* ---------- 문제 만들기 · 채점 ---------- */
  const text = (w, f) => f === 'zh' ? w.zh : String(w[f] || '');
  const canAsk = (w, k, lang) => { const [a, b] = KINDS[lang][k]; return !!text(w, a) && !!text(w, b); };
  function makeQ(w, kind, lang, typing) {
    const [from, to] = KINDS[lang][kind], answer = text(w, to), q = { w, kind, from, to, answer, mine: null, ok: null };
    if (typing) return q;
    const same = x => x.zh === w.zh || x.ko === w.ko || (x.en && x.en === w.en) || x.py === w.py;
    const near = x => (x.area === w.area ? 0 : 2) + (Math.abs(x.zh.length - w.zh.length) > 1 ? 1 : 0);
    const seen = new Set([answer]);
    const pool = shuffle(ALL.filter(x => !same(x) && text(x, to) && (lang === 'zh' || x.def))).sort((a, b) => near(a) - near(b));
    const others = [];
    for (const x of pool) { const v = text(x, to); if (!seen.has(v)) { seen.add(v); others.push(v); if (others.length === 3) break; } }
    q.choices = shuffle([answer, ...others]);
    return q;
  }
  const bare = s => String(s).toLowerCase().replace(/\([^)]*\)/g, '').replace(/[\s.,。，、·!?'’~-]/g, '');
  const parts = s => String(s).split(/[,、·/]/).concat(s).map(bare).filter(Boolean);
  /* 병음 : nǐ hǎo · ni3 hao3 · nihao(성조 없이) 모두 인정 */
  const TONE = { '\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4 };
  function pyKey(s) {
    let l = '', t = '';
    for (const c of String(s).toLowerCase().replace(/u:/g, 'v').normalize('NFD').replace(/u\u0308/g, 'v')) { if (TONE[c]) t += TONE[c]; else if (/[1-4]/.test(c)) t += c; else if (/[a-z]/.test(c)) l += c; }
    return [l, t];
  }
  function isRight(q, a) {
    if (q.choices) return a === q.answer;
    if (!bare(a)) return false;
    if (q.to === 'py') { const [l, t] = pyKey(a), [al, at] = pyKey(q.answer); return l === al && (!t || t === at); }
    if (q.to === 'zh') return bare(a) === bare(q.answer) || ALL.some(x => x.zh === a.trim() && x.ko === q.w.ko);
    return parts(q.answer).includes(bare(a)) || (q.to === 'en' && ALL.some(x => x.ko === q.w.ko && bare(x.en) === bare(a)));
  }

  /* ---------- 공통 조각 ---------- */
  const btn = (label, act, cls, attrs) => `<button type="button" class="vc-btn ${cls || ''}" data-v="${act}" ${attrs || ''}>${label}</button>`;
  const seg = (items, cur, act, label) => `<div class="vc-seg" role="group"${label ? ` aria-label="${label}"` : ''}>${items.map(([k, n]) => `<button type="button" class="${k === cur ? 'on' : ''}" aria-pressed="${k === cur}" data-v="${act}" data-k="${k}">${n}</button>`).join('')}</div>`;
  const toggle = (on, act, label) => `<button type="button" role="switch" aria-checked="${on}" class="vc-toggle${on ? ' on' : ''}" data-v="${act}"><i></i><span>${label}</span></button>`;
  const empty = s => `<div class="vc-empty">${s}</div>`;

  /* =====================================================================
     Vocabulary 단어장 (단어장 · 단어 시험 · 따라 쓰기)
     ===================================================================== */
  const B = { open: false };
  let box, tool, lastFocus = {};
  function shell(id, label) {
    const el = document.createElement('div');
    el.id = id; el.className = 'vc-overlay';
    el.innerHTML = `<section class="vc-box" role="dialog" aria-modal="true" aria-label="${label}"><header class="vc-head"></header><div class="vc-body"></div></section>`;
    el.addEventListener('mousedown', e => { if (e.target === el) (id === 'vcBook' ? closeBook : closeTool)(); });
    document.body.appendChild(el);
    return el;
  }
  /* cfg : { title, lang, langs, scopes:[[id, 이름]], scope, words(scope, lang) } */
  function openBook(cfg, view) {
    if (!box) { box = shell('vcBook', 'Vocabulary 단어장'); box.addEventListener('click', bookClick); box.addEventListener('input', bookInput); }
    lastFocus.book = document.activeElement;
    Object.assign(B, { open: true, cfg, lang: cfg.lang, scope: cfg.scope, view: view || 'dict', field: 'all', layout: 'list', hide: false, onlyWrong: false, q: '', pdf: false, pdfKind: 'list', pdfRand: false, quiz: null, qKind: 'mix', qTyping: false, qCount: 20, wi: 0, ci: 0, recall: false });
    box.classList.add('open');
    refreshWords(); drawBook();
    box.querySelector('[data-v="close"]').focus();
  }
  function closeBook() {
    if (!B.open) return;
    B.open = false; stopWriter();
    box.classList.remove('open');
    if (lastFocus.book && lastFocus.book.isConnected) lastFocus.book.focus();
  }
  function refreshWords() { B.words = B.cfg.words(B.scope, B.lang).filter(w => head(w, B.lang)); B.wi = 0; B.ci = 0; }
  const cols = () => COLS[B.lang].filter(c => c !== 'sent' || B.words.some(w => w.sent));
  const shownCols = () => B.field === 'all' ? cols() : [B.field];
  function filtered() {
    const wrong = wrongAll(), s = B.q.trim().toLowerCase(), flat = x => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g, '');
    return B.words.filter(w => (!B.onlyWrong || wrong[key(w, B.lang)]) && (!s || [w.zh, w.ko, w.en, w.def].some(v => v.toLowerCase().includes(s)) || flat(w.py).includes(flat(s) || '-')));
  }
  function drawBook() {
    const zh = B.lang === 'zh';
    if (!zh && B.view === 'write') B.view = 'dict';
    box.querySelector('.vc-head').innerHTML = `<div class="vc-title"><i class="fas fa-book-open" aria-hidden="true"></i><span>Vocabulary</span>${seg([['dict', '단어장'], ['test', '단어 시험']].concat(zh ? [['write', '따라 쓰기']] : []), B.view, 'view', '화면')}</div>`
      + (B.cfg.langs.length > 1 ? seg(B.cfg.langs.map(l => [l, LANG[l]]), B.lang, 'lang', '단어 언어') : '')
      + `<button type="button" class="vc-x" data-v="close" aria-label="단어장 닫기"><i class="fas fa-times"></i></button>`;
    const body = box.querySelector('.vc-body');
    stopWriter();
    if (B.view === 'dict') { body.innerHTML = dictHtml(); drawList(); }
    else if (B.view === 'test') { body.innerHTML = scopeHtml() + `<div class="vc-scroll">${quizHtml(B.quiz)}</div>`; focusQuiz(box); }
    else drawWrite();
  }
  const scopeHtml = () => B.cfg.scopes && !(B.view === 'test' && B.quiz) ? `<div class="vc-scope"><b>${esc(B.cfg.title)}</b>${seg(B.cfg.scopes, B.scope, 'scope', '단어 범위')}</div>` : B.view === 'dict' || !B.quiz ? `<div class="vc-scope"><b>${esc(B.cfg.title)}</b></div>` : '';
  function dictHtml() {
    return scopeHtml() + `<div class="vc-controls"><span class="vc-lab">보기</span>${seg([['all', '모두']].concat(cols().map(c => [c, FIELD[c]])), B.field, 'field', '보기')}`
      + seg([['card', '카드'], ['list', '목록']], B.layout, 'layout', '모양') + toggle(B.hide, 'hide', '뜻 가리기') + `<span id="vcWrongT">${toggle(B.onlyWrong, 'wrong', '틀린 단어만')}</span>`
      + `<label class="vc-search"><i class="fas fa-search" aria-hidden="true"></i><input data-vi="q" value="${esc(B.q)}" placeholder="${B.lang === 'zh' ? '중국어·병음·한글·영어로 검색' : '영어·한글·풀이로 검색'}" aria-label="단어 검색"></label>`
      + btn(`PDF 만들기 <i class="fas fa-chevron-${B.pdf ? 'up' : 'down'}"></i>`, 'pdf', 'line', `aria-expanded="${B.pdf}"`) + '</div>'
      + (B.pdf ? pdfHtml() : '') + '<div class="vc-count" id="vcCount"></div><div class="vc-scroll" id="vcList"></div>';
  }
  function pdfHtml() {
    const kinds = [['list', '단어 목록'], ['test', '시험지']].concat(B.lang === 'zh' ? [['write', '쓰기 연습지']] : []);
    const note = { list: '지금 보기 설정대로 인쇄합니다. 뜻 가리기를 켜면 뜻 칸이 비어 나옵니다.', test: '뜻을 쓰는 시험지와 정답지가 함께 나옵니다.', write: '글자마다 연한 글씨와 빈칸이 있는 연습지입니다.' }[B.pdfKind];
    return `<div class="vc-pdf">${seg(kinds, B.pdfKind, 'pdfKind', '인쇄 종류')}${toggle(B.pdfRand, 'pdfRand', '순서 섞기')}<span>${note}</span>${btn('<i class="fas fa-print"></i> 인쇄 · PDF 저장', 'print', 'solid')}</div>`;
  }
  const sayBtn = w => `<button type="button" class="vc-ic" data-v="say" data-k="${esc(head(w, B.lang))}" aria-label="${esc(head(w, B.lang))} 발음 듣기"><i class="fas fa-volume-up"></i></button>`;
  function wordHtml(w, i, wrong) {
    const zh = B.lang === 'zh', n = wrong[key(w, B.lang)];
    return `<div class="vc-word"><strong lang="${zh ? 'zh-CN' : 'en'}">${esc(head(w, B.lang))}</strong>${sayBtn(w)}${zh && hanOf(w.zh).length ? `<button type="button" class="vc-ic" data-v="writeOne" data-k="${i}" aria-label="${esc(w.zh)} 따라 쓰기"><i class="fas fa-pen"></i></button>` : ''}${n ? `<small>오답 ${n}</small>` : ''}</div>${zh ? `<div class="vc-py">${w.hidePy ? '병음은 답을 고른 뒤에 나옵니다' : esc(w.py)}</div>` : ''}`;
  }
  function cellHtml(w, c) {
    if (c === 'sent') return w.sent ? `<div class="vc-sent" lang="${B.lang === 'zh' ? 'zh-CN' : 'en'}"><em>${w.no}번</em> ${w.sent}</div>` : '';
    const v = c === 'zh' ? `<span lang="zh-CN">${esc(w.zh)}</span> <i>${esc(w.py)}</i>` : esc(text(w, c)) || '–';
    return B.hide ? `<button type="button" class="vc-mean masked" data-v="peek" aria-label="가린 뜻 보기">${v}</button>` : `<div class="vc-mean">${v}</div>`;
  }
  function drawList() {
    const list = filtered(), wrong = wrongAll(), cs = shownCols(), nWrong = B.words.filter(w => wrong[key(w, B.lang)]).length;
    box.querySelector('#vcWrongT').innerHTML = toggle(B.onlyWrong, 'wrong', `틀린 단어만 (${nWrong})`);
    box.querySelector('#vcCount').textContent = `${list.length}개 단어${B.cfg.scopes || B.cfg.order ? ' · 문제와 보기에 나온 순서' : ''}${B.hide ? ' · 가려진 칸을 누르면 보입니다' : ''}`;
    const at = new Map(B.words.map((w, i) => [w, i]));
    box.querySelector('#vcList').innerHTML = !list.length ? empty(B.onlyWrong ? '틀린 단어가 아직 없습니다. 단어 시험을 보면 틀린 단어가 여기에 모입니다.' : B.q ? '찾는 단어가 없습니다.' : '이 문제에는 단어장에 있는 단어가 없습니다. 위에서 모의고사 전체를 골라 보세요.')
      : B.layout === 'list'
        ? `<table class="vc-table n${cs.length}"><thead><tr><th scope="col">#</th><th scope="col">단어</th>${cs.map(c => `<th scope="col">${FIELD[c]}</th>`).join('')}</tr></thead><tbody>${list.map((w, i) => `<tr><td class="vc-no">${String(i + 1).padStart(3, '0')}</td><td>${wordHtml(w, at.get(w), wrong)}</td>${cs.map(c => `<td class="c-${c}" data-h="${FIELD[c]}">${cellHtml(w, c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
        : `<div class="vc-cards">${list.map(w => `<article>${wordHtml(w, at.get(w), wrong)}${cs.map(c => `<div class="c-${c}">${cellHtml(w, c)}</div>`).join('')}</article>`).join('')}</div>`;
  }
  function bookInput(e) {
    if (e.target.dataset.vi === 'q') { B.q = e.target.value; drawList(); }
  }
  function bookClick(e) {
    const el = e.target.closest('[data-v]');
    if (!el) return;
    const a = el.dataset.v, k = el.dataset.k;
    if (a === 'close') return closeBook();
    if (a === 'say') return say(k, B.lang);
    if (a === 'peek') return el.classList.toggle('masked');
    if (a === 'print') return printBook();
    if (a === 'writeOne') { B.view = 'write'; B.wi = +k; B.ci = 0; return drawBook(); }
    if (B.view === 'write' && writeClick(a, k)) return;
    if (B.view === 'test' && quizClick(B, a, k, el, drawBook)) return;
    if (a === 'view') { B.view = k; B.quiz = null; }
    else if (a === 'lang') { B.lang = k; B.field = 'all'; B.quiz = null; B.q = ''; if (!KINDS[k][B.qKind]) B.qKind = 'mix'; if (B.pdfKind === 'write') B.pdfKind = 'list'; refreshWords(); }
    else if (a === 'scope') { B.scope = k; refreshWords(); }
    else if (a === 'field' || a === 'layout' || a === 'pdfKind') B[a] = k;
    else if (a === 'hide' || a === 'pdf' || a === 'pdfRand') B[a] = !B[a];
    else if (a === 'wrong') B.onlyWrong = !B.onlyWrong;
    else if (a === 'qKind') B.qKind = k;
    else if (a === 'qTyping') B.qTyping = k === '1';
    else if (a === 'qCount') B.qCount = +k;
    else if (a === 'clearWrong') { const o = wrongAll(); B.words.forEach(w => delete o[key(w, B.lang)]); wrongSave(o); }
    else if (a === 'qStart' || a === 'qWrong') {
      const wrong = wrongAll(), kinds = Object.keys(KINDS[B.lang]);
      const src = shuffle(a === 'qWrong' ? B.words.filter(w => wrong[key(w, B.lang)]) : B.words).filter(w => !w.hidePy);
      const qs = [];
      src.forEach((w, i) => {
        if (B.qCount && qs.length >= B.qCount) return;
        const order = B.qKind === 'mix' ? kinds.slice(i % kinds.length).concat(kinds.slice(0, i % kinds.length)) : [B.qKind];
        const kd = order.find(x => canAsk(w, x, B.lang));
        if (kd) qs.push(makeQ(w, kd, B.lang, B.qTyping));
      });
      if (qs.length) B.quiz = { qs, i: 0, lang: B.lang, done: false };
    } else return;
    drawBook();
  }

  /* ---------- 단어 시험 (단어장 · 출제 도구 공용) ---------- */
  const kindLabel = k => `${KIND_NAME[k][0]} → ${KIND_NAME[k][1]}`;
  function quizSetupHtml() {
    const wrong = wrongAll(), nW = B.words.filter(w => wrong[key(w, B.lang)]).length;
    return `<div class="vc-setup"><h2>단어 시험</h2><div class="vc-row"><span>유형</span>${seg([['mix', '섞어서']].concat(Object.keys(KINDS[B.lang]).map(k => [k, kindLabel(k)])), B.qKind, 'qKind')}</div>`
      + `<div class="vc-row"><span>답하기</span>${seg([['0', '4개 중 고르기'], ['1', '직접 쓰기']], B.qTyping ? '1' : '0', 'qTyping')}</div>`
      + `<div class="vc-row"><span>문항 수</span>${seg([['10', '10'], ['20', '20'], ['50', '50'], ['0', '전부']], String(B.qCount), 'qCount')}</div>`
      + `<div class="vc-acts">${btn(`시험 시작 (단어 ${B.words.length}개에서)`, 'qStart', 'solid', B.words.length ? '' : 'disabled')}${nW ? btn(`틀린 단어 ${nW}개로 시험`, 'qWrong', 'line') : ''}</div>${nW ? btn('틀린 단어 기록 지우기', 'clearWrong', 'link') : ''}</div>`;
  }
  const show = (q, f) => f === 'zh' ? `<span lang="zh-CN">${esc(q.w.zh)}</span>` : f === 'en' || f === 'def' ? `<span lang="en">${esc(text(q.w, f))}</span>` : esc(text(q.w, f));
  function quizHtml(Z) {
    if (!Z) return quizSetupHtml();
    const n = Z.qs.length, right = Z.qs.filter(q => q.ok).length;
    if (Z.done) {
      const bad = Z.qs.filter(q => !q.ok);
      return `<div class="vc-setup"><div class="vc-score"><b>${right}</b> / ${n}</div><h2>정답률 ${Math.round(right / n * 100)}%</h2>`
        + (bad.length ? `<ul class="vc-bad">${bad.map(q => `<li><b lang="${Z.lang === 'zh' ? 'zh-CN' : 'en'}">${esc(head(q.w, Z.lang))}</b>${Z.lang === 'zh' ? `<i>${esc(q.w.py)}</i>` : ''}<span>${esc(q.w.ko)}</span><small>내 답: ${esc(q.mine || '모름')}</small></li>`).join('')}</ul>` : '<p>모두 맞혔습니다.</p>')
        + `<div class="vc-acts">${bad.length ? btn(`틀린 ${bad.length}문제 다시`, 'zRetry', 'solid') : ''}${btn('같은 단어로 다시', 'zAgain', 'line')}${btn('처음으로', 'zQuit', 'line')}</div></div>`;
    }
    const q = Z.qs[Z.i], done = q.ok !== null, zhAns = q.to === 'zh';
    return `<div class="vc-quiz"><div class="vc-prog"><span>${Z.i + 1} / ${n}</span><span>맞힌 문제 ${right}</span></div><div class="vc-bar"><i style="width:${(Z.i + (done ? 1 : 0)) / n * 100}%"></i></div>`
      + `<div class="vc-ask f-${q.from}"><small>${kindLabel(q.kind)}</small><strong>${show(q, q.from)}</strong>${q.from === 'zh' || (q.from === 'en') ? `<button type="button" class="vc-ic" data-v="zSay" data-k="${esc(text(q.w, q.from))}" aria-label="발음 듣기"${q.to === 'py' && !done ? ' hidden' : ''}><i class="fas fa-volume-up"></i></button>` : ''}</div>`
      + (q.choices ? `<div class="vc-opts">${q.choices.map((c, i) => `<button type="button" data-v="zPick" data-k="${i}" class="${done ? c === q.answer ? 'right' : c === q.mine ? 'bad' : '' : ''}"${done ? ' disabled' : ''}${zhAns ? ' lang="zh-CN"' : ''}><b>${i + 1}</b><span>${esc(c)}</span></button>`).join('')}</div>`
        : `<form class="vc-type" data-vform="1"><input data-vi="ans" autocomplete="off" autocapitalize="off" spellcheck="false" value="${done ? esc(q.mine || '') : ''}"${done ? ' disabled' : ''} placeholder="${{ ko: '한글 뜻', zh: '중국어', py: '병음 (성조는 생략 가능)', en: '영어' }[q.to]}을 쓰고 Enter" aria-label="답">${done ? '' : btn('확인', 'zCheck', 'solid')}</form>`)
      + `<div class="vc-fb" aria-live="polite">${done ? `<p class="${q.ok ? 'ok' : 'no'}"><b>${q.ok ? '정답입니다.' : '오답입니다.'}</b> <span lang="zh-CN">${esc(q.w.zh)}</span> <i>${esc(q.w.py)}</i> ${esc(q.w.ko)}${q.w.en ? ` · ${esc(q.w.en)}` : ''}</p>${!q.ok && !q.choices ? btn('맞은 것으로 하기', 'zFix', 'link') : ''}` : ''}</div>`
      + `<div class="vc-acts between">${btn('그만하기', 'zQuit', 'link')}${done ? btn(Z.i + 1 === n ? '결과 보기' : '다음 문제', 'zNext', 'solid') : btn('모르겠어요', 'zSkip', 'line')}</div></div>`;
  }
  function focusQuiz(root) {
    const el = root.querySelector('[data-vi="ans"]:not([disabled])') || root.querySelector('[data-v="zNext"]');
    if (el) el.focus({ preventScroll: true });
  }
  function answer(Z, a) {
    const q = Z.qs[Z.i];
    if (q.ok !== null) return;
    q.mine = a; q.ok = isRight(q, a);
    if (!q.ok) { q.was = wrongAll()[key(q.w, Z.lang)] || 0; wrongAdd(q.w, Z.lang); }
  }
  /* st.quiz 를 바꾸고 draw() 로 다시 그림. 처리했으면 true */
  function quizClick(st, a, k, el, draw) {
    const Z = st.quiz;
    if (!Z || a[0] !== 'z') return false;
    const q = Z.qs[Z.i];
    if (a === 'zSay') { say(k, q.from === 'en' ? 'en' : 'zh'); return true; }
    if (a === 'zPick') answer(Z, q.choices[+k]);
    else if (a === 'zCheck') { const v = el.closest('.vc-quiz').querySelector('[data-vi="ans"]').value; if (!v.trim()) return true; answer(Z, v); }
    else if (a === 'zSkip') answer(Z, '');
    else if (a === 'zFix') { q.ok = true; const o = wrongAll(), id = key(q.w, Z.lang); if (q.was) o[id] = q.was; else delete o[id]; wrongSave(o); }
    else if (a === 'zNext') { if (Z.i + 1 === Z.qs.length) Z.done = true; else Z.i++; }
    else if (a === 'zRetry' || a === 'zAgain') st.quiz = { lang: Z.lang, i: 0, done: false, qs: shuffle(a === 'zRetry' ? Z.qs.filter(x => !x.ok) : Z.qs).map(x => makeQ(x.w, x.kind, Z.lang, !x.choices)) };
    else if (a === 'zQuit') st.quiz = null;
    draw();
    return true;
  }

  /* ---------- 따라 쓰기 ----------
     획순 : Hanzi Writer (MIT) + 글자 자료 (Arphic Public License), 처음 열 때 jsDelivr 에서 받음. 쓴 글씨는 저장하거나 보내지 않음 */
  const HW = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.3/dist/hanzi-writer.min.js', HW_DATA = 'https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/';
  let hwLib = null, writer = null, run = 0;
  const glyphs = new Map();
  const loadWriter = () => hwLib || (hwLib = new Promise((ok, fail) => {
    const x = document.createElement('script');
    x.src = HW; x.crossOrigin = 'anonymous'; x.integrity = 'sha384-xd6VpwMU5AxPFzG/nyhXrW70SSR2usiUNV8RrA0wlOjYlCrZyzZC6JiR/mT51pm2';
    x.onload = () => ok(window.HanziWriter); x.onerror = () => { hwLib = null; x.remove(); fail(new Error('Hanzi Writer')); };
    document.head.appendChild(x);
  }));
  const loadGlyph = c => {
    if (!glyphs.has(c)) glyphs.set(c, fetch(HW_DATA + encodeURIComponent(c) + '.json').then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).catch(e => { glyphs.delete(c); throw e; }));
    return glyphs.get(c);
  };
  function stopWriter() { run++; if (writer) { try { writer.cancelQuiz(); } catch (e) { /* 이미 끝남 */ } writer = null; } }
  const GRID = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M0 50H100M50 0V100M0 0L100 100M100 0L0 100" fill="none" stroke="#cbdcdc" stroke-width=".6" stroke-dasharray="3 3"/></svg>';
  function drawWrite() {
    stopWriter();
    const body = box.querySelector('.vc-body'), ws = B.words, w = ws[B.wi];
    if (!w) { body.innerHTML = scopeHtml() + empty('따라 쓸 단어가 없습니다. 위에서 모의고사 전체를 골라 보세요.'); return; }
    const chars = hanOf(w.zh), fin = B.ci >= chars.length, c = chars[Math.min(B.ci, chars.length - 1)], hide = B.recall && !fin;
    body.innerHTML = scopeHtml() + `<div class="vc-scroll"><div class="vc-write"><div class="vc-write-l"><div class="vc-wn">${B.wi + 1} / ${ws.length}</div>`
      + `<div class="vc-chips" aria-label="쓸 글자">${chars.map((x, i) => `<button type="button" data-v="wChar" data-k="${i}" lang="zh-CN" class="${i === B.ci ? 'on' : i < B.ci ? 'done' : ''}" aria-label="${i + 1}번째 글자">${hide && i >= B.ci ? '?' : x}</button>`).join('')}</div>`
      + `<div class="vc-write-py">${w.hidePy ? '' : esc(w.py)} ${sayBtn(w)}</div><div class="vc-write-ko">${esc(w.ko)}</div>${w.en ? `<div class="vc-write-en" lang="en">${esc(w.en)}</div>` : ''}`
      + `<div class="vc-row left">${seg([['0', '보고 쓰기'], ['1', '외워 쓰기']], B.recall ? '1' : '0', 'wRecall', '쓰기 방식')}</div></div>`
      + `<div class="vc-write-r"><div class="vc-pad" role="img" aria-label="한자 쓰는 칸">${GRID}</div><p class="vc-pad-note" aria-live="polite">획순을 불러오는 중입니다…</p><div class="vc-acts">${btn('획순 보기', 'wShow', 'line')}${btn('다시 쓰기', 'wAgain', 'line')}</div></div></div>`
      + `<div class="vc-acts between vc-write-nav">${btn('<i class="fas fa-chevron-left"></i> 이전 단어', 'wPrev', 'line', B.wi ? '' : 'disabled')}${btn('다음 단어 <i class="fas fa-chevron-right"></i>', 'wNext', 'solid', B.wi < ws.length - 1 ? '' : 'disabled')}</div>`
      + '<p class="vc-credit">획순: Hanzi Writer, 글자 자료 Arphic Public License</p></div>';
    startWriter(c, fin);
  }
  async function startWriter(c, fin) {
    const id = run, pad = box.querySelector('.vc-pad'), note = box.querySelector('.vc-pad-note'), live = () => id === run;
    const tell = (s, bad) => { note.textContent = s; note.classList.toggle('bad', !!bad); };
    let data;
    try { data = (await Promise.all([loadGlyph(c), loadWriter()]))[0]; }
    catch (e) { if (live()) tell('이 글자의 획순을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.', true); return; }
    if (!live()) return;
    const n = data.strokes.length, size = pad.clientWidth;
    const wr = writer = window.HanziWriter.create(pad, c, { width: size, height: size, padding: size * 0.06, showCharacter: false, showOutline: !B.recall || fin, strokeColor: '#1f2d2d', outlineColor: '#d3dfdf', drawingColor: '#00796b', drawingWidth: Math.max(14, size / 18), highlightColor: '#7cc4ba', strokeAnimationSpeed: 1.2, delayBetweenStrokes: 250, charDataLoader: () => data });
    const quiz = () => {
      tell(B.recall ? `획순대로 ${n}획을 써 보세요.` : `흐린 글자를 따라 ${n}획을 써 보세요.`);
      wr.quiz({
        showHintAfterMisses: B.recall ? 3 : 2,
        onMistake: () => { if (live()) tell('획의 순서나 방향이 다릅니다. 다시 써 보세요.', true); },
        onCorrectStroke: d => { if (live() && d.strokesRemaining) tell(`${n - d.strokesRemaining} / ${n}획`); },
        onComplete: () => setTimeout(() => { if (live()) { B.ci++; drawWrite(); } }, 700),
      });
    };
    const ready = () => { if (fin) { wr.showCharacter(); tell('다 썼습니다. 다음 단어로 넘어가세요.'); } else quiz(); };
    B.showStrokes = async () => {
      wr.cancelQuiz(); await wr.hideCharacter({ duration: 0 });
      if (!live()) return;
      tell('획순을 보여 드리고 있습니다.'); await wr.animateCharacter();
      if (!live()) return;
      if (!fin) await wr.hideCharacter({ duration: 200 });
      if (live()) ready();
    };
    ready();
  }
  function writeClick(a, k) {
    if (a === 'wShow') { if (writer && B.showStrokes) B.showStrokes(); return true; }
    if (a === 'wChar') B.ci = +k;
    else if (a === 'wAgain') { if (B.ci >= hanOf(B.words[B.wi].zh).length) B.ci = 0; }
    else if (a === 'wRecall') { B.recall = k === '1'; B.ci = 0; }
    else if (a === 'wPrev') { B.wi--; B.ci = 0; }
    else if (a === 'wNext') { B.wi++; B.ci = 0; }
    else return false;
    drawWrite();
    return true;
  }

  /* ---------- 인쇄 (PDF 저장) ---------- */
  function printDoc(title, body) {
    const win = window.open('', '_blank');
    if (!win) { alert('인쇄 창이 막혔습니다. 브라우저에서 이 사이트의 팝업을 허용한 뒤 다시 눌러 주세요.'); return; }
    win.document.write(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>${esc(title)}</title><style>
      @page{size:A4;margin:14mm 13mm}*{box-sizing:border-box}body{font-family:'Noto Sans KR','Malgun Gothic','Noto Sans SC','Microsoft YaHei',sans-serif;color:#17282a;font-size:11pt;line-height:1.5;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      h1{font-size:17pt;margin:0 0 2mm}.meta{color:#5b6b6d;font-size:9.5pt;margin:0 0 5mm;display:flex;justify-content:space-between;gap:10mm}h2{font-size:12pt;margin:6mm 0 2mm;color:#00695c}
      table{width:100%;border-collapse:collapse}th,td{border-bottom:1px solid #cfdada;padding:2mm;text-align:left;vertical-align:top}th{border-bottom:2px solid #00796b;font-size:9.5pt}tr{break-inside:avoid}td.n{width:9mm;color:#5b6b6d;font-size:9pt}.w{font-weight:700}[lang="zh-CN"]{font-family:'Noto Sans SC','Microsoft YaHei',sans-serif}small{display:block;color:#5b6b6d;font-weight:400}mark{background:#d8f1ec}
      .qs{columns:2;column-gap:10mm}.q{break-inside:avoid;padding:2mm 0;border-bottom:1px solid #cfdada;display:flex;gap:3mm}.q i{font-style:normal;color:#5b6b6d;width:7mm}.q span{flex:1}.q u{flex:1;text-decoration:none}.one{columns:1}.pb{break-before:page}
      .wr{break-inside:avoid;margin:0 0 4mm}.wr p{margin:0 0 1mm}.g{display:flex;flex-wrap:wrap}.g b{position:relative;width:15mm;height:15mm;border:1px solid #8fb5b0;margin:0 -1px -1px 0;display:grid;place-items:center;font:400 30pt/1 'KaiTi','STKaiti','Noto Serif SC','Microsoft YaHei',serif;color:#17282a;background:linear-gradient(#d9e6e4,#d9e6e4) 50% 0/1px 100% no-repeat,linear-gradient(#d9e6e4,#d9e6e4) 0 50%/100% 1px no-repeat}.g b.f{color:#c6d3d3}
    </style></head><body>${body}</body></html>`);
    win.document.close(); win.focus();
    setTimeout(() => win.print(), 400);
  }
  const metaHtml = n => `<p class="meta"><span>${n}</span><span>이름: ________________　날짜: ____________　점수: ______</span></p>`;
  function paperHtml(title, qs, lang, withKey) {
    const groups = Object.keys(KINDS[lang]).map(k => [k, qs.filter(q => q.kind === k)]).filter(g => g[1].length);
    let no = 0; const num = new Map(); groups.forEach(g => g[1].forEach(q => num.set(q, ++no)));
    const part = key2 => groups.map(([k, list]) => `<h2>${kindLabel(k)}</h2><div class="qs${k === 'de' ? ' one' : ''}">${list.map(q => `<div class="q"><i>${num.get(q)}</i><span>${show(q, q.from)}</span><u>${key2 ? `<b>${show(q, q.to)}</b>` : ''}</u></div>`).join('')}</div>`).join('');
    return `<h1>${esc(title)}</h1>${metaHtml(qs.length + '문항')}${part(false)}` + (withKey ? `<h1 class="pb">${esc(title)} 정답</h1>${part(true)}` : '');
  }
  function printBook() {
    let list = filtered().filter(w => !w.hidePy);
    if (B.pdfRand) list = shuffle(list);
    if (!list.length) return;
    const t = `${B.cfg.title} 단어`, zh = B.lang === 'zh', cs = shownCols();
    if (B.pdfKind === 'test') return printDoc(t + ' 시험', paperHtml(t + ' 시험', list.map(w => ({ w, kind: zh ? 'zk' : 'ek', from: B.lang, to: 'ko' })), B.lang, true));
    if (B.pdfKind === 'write') return printDoc(t + ' 쓰기 연습', `<h1>${esc(t)} 쓰기 연습</h1>` + list.map(w => { const c = hanOf(w.zh), reps = Math.max(1, Math.floor(12 / c.length)); return `<div class="wr"><p><b lang="zh-CN">${esc(w.zh)}</b>　${esc(w.py)}　${esc(w.ko)}</p><div class="g" lang="zh-CN">${Array.from({ length: reps }, (_, r) => c.map(x => `<b class="${r ? 'f' : ''}">${r < Math.max(2, Math.ceil(reps / 2)) ? x : ''}</b>`).join('')).join('')}</div></div>`; }).join(''));
    printDoc(t, `<h1>${esc(t)}</h1><p class="meta"><span>${list.length}개</span></p><table><thead><tr><th>#</th><th>단어</th>${cs.map(c => `<th>${FIELD[c]}</th>`).join('')}</tr></thead><tbody>${list.map((w, i) => `<tr><td class="n">${i + 1}</td><td class="w"${zh ? ' lang="zh-CN"' : ''}>${esc(head(w, B.lang))}${zh ? `<small>${esc(w.py)}</small>` : ''}</td>${cs.map(c => `<td>${c === 'sent' ? w.sent || '' : B.hide ? '' : c === 'zh' ? `<span lang="zh-CN">${esc(w.zh)}</span> ${esc(w.py)}` : esc(text(w, c))}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
  }

  /* =====================================================================
     단어 출제 도구
     ===================================================================== */
  const T = { open: false, src: 'area', lang: 'zh', area: 'math', sel: new Set(), n: {}, typing: false, range: '', quiz: null, keySheet: true, title: '' };
  const areasNow = () => AREAS.filter(a => T.lang === 'zh' || a.units.some(u => u.words.some(w => w.def)));
  const testsNow = () => mockTests().filter(t => mockLangs(t).includes(T.lang) && mockQuestions(t.id).length);
  /* 왼쪽 목록 한 줄 : { id, name, words } */
  function rowsNow() {
    if (T.src === 'mock') return testsNow().map(t => ({ id: 'mock/' + t.id, name: t.title, words: wordsOfTest(t, T.lang) })).filter(r => r.words.length);
    const a = areasNow().find(x => x.id === T.area) || areasNow()[0];
    return a.units.map((u, i) => ({ id: `${a.id}/${i}`, name: u.t, words: u.words.filter(w => T.lang === 'zh' || w.def) })).filter(r => r.words.length);
  }
  function selectedWords() {
    const out = new Map();
    T.sel.forEach(id => {
      const k = id.indexOf('/'), a = id.slice(0, k), b = id.slice(k + 1);
      const ws = a === 'mock' ? (mockTest(b) ? wordsOfTest(mockTest(b), T.lang) : []) : ((AREAS.find(x => x.id === a) || { units: [] }).units[+b] || { words: [] }).words;
      ws.forEach(w => { if ((T.lang === 'zh' || w.def) && !out.has(w.zh)) out.set(w.zh, w); });
    });
    return Array.from(out.values());
  }
  function selTitle() {
    const names = Array.from(new Set(Array.from(T.sel, id => { const k = id.indexOf('/'), a = id.slice(0, k); return a === 'mock' ? (mockTest(id.slice(k + 1)) || {}).title : (AREAS.find(x => x.id === a) || {}).name; }).filter(Boolean)));
    return names.length > 2 ? `${names[0]} 외 ${names.length - 1}개` : names.join(' · ') || 'CSCA';
  }
  const poolFor = (ws, k) => ws.filter(w => canAsk(w, k, T.lang));
  const countOf = (ws, k) => Math.min(T.n[k] || 0, poolFor(ws, k).length);
  function openTool() {
    if (!tool) {
      tool = shell('vcTool', '단어 출제');
      tool.addEventListener('click', toolClick);
      tool.addEventListener('input', toolInput);
      tool.addEventListener('change', toolChange);
    }
    lastFocus.tool = document.activeElement;
    T.open = true; T.quiz = null;
    tool.classList.add('open');
    tool.querySelector('.vc-head').innerHTML = `<div class="vc-title"><i class="fas fa-spell-check" aria-hidden="true"></i><span>단어 출제하기</span></div><button type="button" class="vc-x" data-v="close" aria-label="단어 출제 닫기"><i class="fas fa-times"></i></button>`;
    const body = tool.querySelector('.vc-body');
    body.innerHTML = empty('단어를 불러오는 중입니다…');
    tool.querySelector('[data-v="close"]').focus();
    load().then(() => { if (T.open) drawTool(); }).catch(() => { body.innerHTML = empty('단어를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 열어 주세요.'); });
  }
  function closeTool() {
    if (!T.open) return;
    T.open = false; tool.classList.remove('open');
    if (lastFocus.tool && lastFocus.tool.isConnected) lastFocus.tool.focus();
  }
  function drawTool() {
    const body = tool.querySelector('.vc-body');
    if (T.quiz) { body.innerHTML = `<div class="vc-scroll">${quizHtml(T.quiz)}</div>`; focusQuiz(tool); return; }
    const old = tool.querySelector('.vt-list'), top = old && T.at === T.src + T.area + T.lang ? old.scrollTop : 0, sc = tool.querySelector('.vc-scroll'), scTop = sc ? sc.scrollTop : 0;
    T.at = T.src + T.area + T.lang;
    const rows = rowsNow(), ws = selectedWords(), all = rows.length && rows.every(r => T.sel.has(r.id)), kinds = Object.keys(KINDS[T.lang]);
    const total = kinds.reduce((s, k) => s + countOf(ws, k), 0);
    body.innerHTML = `<div class="vc-scroll vt"><p class="vt-lead">외울 단어와 문항 수를 고르면 바로 시험을 보거나 시험지로 뽑을 수 있습니다.</p>`
      + `<div class="vt-tabs">${seg([['area', '영역별 단어'], ['mock', '모의고사별 단어']], T.src, 'tSrc', '단어 묶음')}${seg([['zh', '中文'], ['en', 'English']], T.lang, 'tLang', '단어 언어')}</div>`
      + `<div class="vt-cols"><div>`
      + (T.src === 'area' ? `<div class="vt-areas" role="group" aria-label="영역">${areasNow().map(a => { const n = a.units.filter((u, i) => T.sel.has(`${a.id}/${i}`)).length; return `<button type="button" class="${a.id === T.area ? 'on' : ''}" aria-pressed="${a.id === T.area}" data-v="tArea" data-k="${a.id}">${esc(a.name)}${n ? `<small>${n}</small>` : ''}</button>`; }).join('')}</div>` : '')
      + `<div class="vt-range"><label for="vtRange">출제 범위 <small>(예: 1-3, 5)</small></label><div><input id="vtRange" data-vi="range" value="${esc(T.range)}" inputmode="text" placeholder="1-3" autocomplete="off">${btn('선택', 'tRange', 'solid')}${btn(all ? '전체 해제' : '전체 선택', 'tAll', 'line', rows.length ? '' : 'disabled')}</div></div>`
      + `<div class="vt-list">${rows.length ? rows.map((r, i) => `<button type="button" role="checkbox" aria-checked="${T.sel.has(r.id)}" data-v="tRow" data-k="${esc(r.id)}"><em>${i + 1}</em><span>${esc(r.name)}</span><small>${r.words.length}개</small><i class="fas fa-check" aria-hidden="true"></i></button>`).join('') : empty('이 언어로 된 단어가 없습니다.')}</div></div>`
      + `<div><div class="vt-sum"><div><b>고른 단어</b><span>${T.sel.size ? esc(selTitle()) : '왼쪽에서 범위를 골라 주세요'}</span></div><strong>${ws.length}<small>개</small></strong></div>`
      + `<div class="vt-kinds"><h3>출제 문제 수</h3>${kinds.map((k, i) => { const max = poolFor(ws, k).length, n = countOf(ws, k); return `<div class="vt-kind"><em>${i + 1}</em><b>${KIND_NAME[k][0]} <i class="fas fa-arrow-right" aria-hidden="true"></i> ${KIND_NAME[k][1]}</b><div class="vt-step"><button type="button" data-v="tDec" data-k="${k}" aria-label="${kindLabel(k)} 줄이기"${n ? '' : ' disabled'}>−</button><input type="number" min="0" max="${max}" value="${n}" data-vn="${k}" aria-label="${kindLabel(k)} 문항 수"${max ? '' : ' disabled'}><button type="button" data-v="tInc" data-k="${k}" aria-label="${kindLabel(k)} 늘리기"${n < max ? '' : ' disabled'}>+</button></div></div>`; }).join('')}`
      + `<div class="vt-opt"><span>답하기</span>${seg([['0', '4개 중 고르기'], ['1', '직접 쓰기']], T.typing ? '1' : '0', 'tTyping', '답하기 방식')}</div><div class="vt-opt"><span>시험지</span>${toggle(T.keySheet, 'tKey', '정답지 함께 인쇄')}</div></div>`
      + `<div class="vt-go">${btn(total ? `시험 시작 (${total}문항)` : '시험 시작', 'tStart', 'solid', total ? '' : 'disabled')}${btn('<i class="fas fa-print"></i> 시험지 인쇄 · PDF', 'tPrint', 'line', total ? '' : 'disabled')}${btn('<i class="fas fa-book-open"></i> 단어장 보기', 'tBook', 'line', ws.length ? '' : 'disabled')}${T.lang === 'zh' ? btn('<i class="fas fa-pen"></i> 따라 쓰기', 'tWrite', 'line', ws.length ? '' : 'disabled') : ''}</div></div></div></div>`;
    tool.querySelector('.vt-list').scrollTop = top; tool.querySelector('.vc-scroll').scrollTop = scTop;
  }
  /* 처음 범위를 고르면 첫 유형을 20문항으로 채워 둔다 */
  function seed() {
    const ks = Object.keys(KINDS[T.lang]);
    if (!T.sel.size) { T.n = {}; return; }
    if (!ks.some(k => T.n[k])) T.n[ks[0]] = Math.min(20, poolFor(selectedWords(), ks[0]).length);
  }
  function buildPaper(typing) {
    const ws = selectedWords(), used = new Set();
    return Object.keys(KINDS[T.lang]).flatMap(k => {
      const pool = shuffle(poolFor(ws, k)).sort((a, b) => used.has(a) - used.has(b));   // 유형끼리 단어가 되도록 겹치지 않게
      return pool.slice(0, countOf(ws, k)).map(w => { used.add(w); return makeQ(w, k, T.lang, typing); });
    });
  }
  function toolInput(e) { if (e.target.dataset.vi === 'range') T.range = e.target.value; }
  function toolChange(e) {
    const k = e.target.dataset.vn;
    if (!k) return;
    T.n[k] = Math.max(0, Math.min(Math.floor(+e.target.value) || 0, poolFor(selectedWords(), k).length));
    drawTool();
  }
  function pickRange() {
    const rows = rowsNow(), pick = new Set();
    T.range.split(/[,，\s]+/).filter(Boolean).forEach(p => {
      const m = p.match(/^(\d+)(?:[-~](\d+))?$/);
      if (m) for (let i = Math.min(+m[1], +(m[2] || m[1])), end = Math.min(rows.length, Math.max(+m[1], +(m[2] || m[1]))); i <= end; i++) if (i > 0) pick.add(i - 1);
    });
    if (!pick.size) return;
    rows.forEach((r, i) => { if (pick.has(i)) T.sel.add(r.id); else T.sel.delete(r.id); });
  }
  function toolClick(e) {
    const el = e.target.closest('[data-v]');
    if (!el || el.disabled) return;
    const a = el.dataset.v, k = el.dataset.k;
    if (a === 'close') return closeTool();
    if (quizClick(T, a, k, el, drawTool)) return;
    if (a === 'tSrc') { T.src = k; T.sel.clear(); T.n = {}; T.range = ''; }
    else if (a === 'tLang') { T.lang = k; T.sel.clear(); T.n = {}; T.range = ''; if (!areasNow().some(x => x.id === T.area)) T.area = areasNow()[0].id; }
    else if (a === 'tArea') { T.area = k; T.range = ''; }
    else if (a === 'tRow') { if (T.sel.has(k)) T.sel.delete(k); else T.sel.add(k); seed(); }
    else if (a === 'tRange') { pickRange(); seed(); }
    else if (a === 'tAll') { const rows = rowsNow(), all = rows.every(r => T.sel.has(r.id)); rows.forEach(r => all ? T.sel.delete(r.id) : T.sel.add(r.id)); seed(); }
    else if (a === 'tInc' || a === 'tDec') { const n = countOf(selectedWords(), k); T.n[k] = Math.max(0, a === 'tInc' ? (Math.floor(n / 5) + 1) * 5 : (Math.ceil(n / 5) - 1) * 5); }
    else if (a === 'tTyping') T.typing = k === '1';
    else if (a === 'tKey') T.keySheet = !T.keySheet;
    else if (a === 'tStart') { const qs = shuffle(buildPaper(T.typing)); if (qs.length) T.quiz = { qs, i: 0, lang: T.lang, done: false }; }
    else if (a === 'tPrint') { const t = selTitle() + ' 단어 시험'; printDoc(t, paperHtml(t, buildPaper(true), T.lang, T.keySheet)); return; }
    else if (a === 'tBook' || a === 'tWrite') { const ws = selectedWords(); openBook({ title: selTitle(), lang: T.lang, langs: [T.lang], order: T.src === 'mock', words: () => ws }, a === 'tWrite' ? 'write' : 'dict'); return; }
    else return;
    drawTool();
    const again = tool.querySelector(`[data-v="${a}"]${k ? `[data-k="${CSS.escape(k)}"]` : ''}:not([disabled])`);
    if (again && !T.quiz) again.focus({ preventScroll: true });
  }

  /* ---------- 모의고사 연습 모드의 단어장 ---------- */
  function openMockVocab() {
    if (!MOCK.test || MOCK.view !== 'exam' || MOCK.mode !== 'practice') return;
    const test = MOCK.test, qs = MOCK.qs, i = MOCK.i;
    load().then(() => {
      if (MOCK.test !== test || MOCK.view !== 'exam') return;
      openBook({
        title: test.title, lang: MOCK.lang, langs: mockLangs(test), scope: 'all', scopes: [['all', '모의고사 전체'], ['one', `지금 문제 (${i + 1}번)`]],
        words: (scope, lang) => wordsOfQuestions(test, scope === 'one' ? [qs[i]] : qs, lang, q => MOCK.ans[qs.indexOf(q)]),
      });
    }).catch(() => alert('단어를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.'));
  }

  /* ---------- 키보드 : 단어 창이 열려 있으면 뒤의 모의고사로 키가 넘어가지 않게 먼저 받는다 ---------- */
  window.addEventListener('keydown', e => {
    const root = B.open ? box : T.open ? tool : null;
    if (!root) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') { e.preventDefault(); (B.open ? closeBook : closeTool)(); return; }
    if (e.key === 'Tab') {
      const f = Array.from(root.querySelectorAll('button:not([disabled]), input:not([disabled])')).filter(x => x.offsetParent);
      const edge = e.shiftKey ? f[0] : f[f.length - 1];
      if (f.length && (document.activeElement === edge || !root.contains(document.activeElement))) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    const st = B.open ? B : T, Z = st.quiz, on = B.open ? B.view === 'test' : true;
    if (e.target.dataset && e.target.dataset.vi === 'range' && e.key === 'Enter') { e.preventDefault(); root.querySelector('[data-v="tRange"]').click(); return; }
    if (!Z || Z.done || !on) return;
    const q = Z.qs[Z.i], hit = s => { const b = root.querySelector(s); if (b) { e.preventDefault(); b.click(); } };
    if (e.target.matches && e.target.matches('input')) { if (e.key === 'Enter') hit('[data-v="zCheck"]'); return; }
    if (q.choices && q.ok === null && /^[1-4]$/.test(e.key)) hit(`[data-v="zPick"][data-k="${+e.key - 1}"]`);
    else if (q.ok !== null && e.key === 'Enter' && !(e.target.matches && e.target.matches('button'))) hit('[data-v="zNext"]');
  }, true);
  document.addEventListener('submit', e => { if (e.target.dataset.vform) e.preventDefault(); });
  document.addEventListener('click', e => { if (e.target.closest('[data-vocab-open]')) { e.preventDefault(); openTool(); } });

  window.openVocabTool = openTool;
  window.openMockVocab = openMockVocab;
})();
