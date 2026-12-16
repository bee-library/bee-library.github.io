/* مكتبة بي · Bee's Library — app.js (the screens; the words are in content.js) */
(function () {
  'use strict';

  var C = window.CONTENT;
  var APP = document.getElementById('app');
  var LS = 'beebook.lang';
  var lang = null;

  /* ---------- language plumbing ---------- */
  function storedLang() { try { var v = localStorage.getItem(LS); return (v === 'ar' || v === 'en') ? v : null; } catch (e) { return null; } }
  function saveLang(v) { try { localStorage.setItem(LS, v); } catch (e) {} }

  /* ---------- what this device remembers ---------- */
  var LS_UNLOCKED = 'beebook.unlocked';

  function readJSON(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function writeJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }

  function unlockedBooks() { var a = readJSON(LS_UNLOCKED, []); return Array.isArray(a) ? a : []; }
  function isBookUnlocked(id) { return unlockedBooks().indexOf(id) !== -1; }
  function unlockBook(id) {
    var a = unlockedBooks();
    if (a.indexOf(id) < 0) { a.push(id); writeJSON(LS_UNLOCKED, a); }
  }
  var LS_PROGRESS = 'beebook.progress';

  /* كل حكاية بتحفظ اللي خلص جواها: الأسئلة اللي اتجاوبت صح، والألعاب اللي خلصت.
     Each story keeps what is really done inside it: the questions answered
     correctly, and the games that were finished. */
  function progressOf(bookId, storyId) {
    var all = readJSON(LS_PROGRESS, {});
    var b = (all && all[bookId]) || {};
    var p = b[storyId] || {};
    return {
      correct: Array.isArray(p.correct) ? p.correct : [],
      tried: Array.isArray(p.tried) ? p.tried : [],
      acts: Array.isArray(p.acts) ? p.acts : [],
      pages: Array.isArray(p.pages) ? p.pages : [],
      heard: !!p.heard
    };
  }
  function saveProgress(bookId, storyId, p) {
    var all = readJSON(LS_PROGRESS, {});
    if (!all || typeof all !== 'object') all = {};
    if (!all[bookId]) all[bookId] = {};
    all[bookId][storyId] = p;
    writeJSON(LS_PROGRESS, all);
  }
  function markQuestion(bookId, storyId, index, wasCorrect) {
    var p = progressOf(bookId, storyId);
    if (p.tried.indexOf(index) < 0) p.tried.push(index);
    if (wasCorrect && p.correct.indexOf(index) < 0) p.correct.push(index);
    saveProgress(bookId, storyId, p);
  }
  function markActivity(bookId, storyId, key) {
    var p = progressOf(bookId, storyId);
    if (p.acts.indexOf(key) < 0) p.acts.push(key);
    saveProgress(bookId, storyId, p);
  }
  function markPage(bookId, storyId, index) {
    var p = progressOf(bookId, storyId);
    if (p.pages.indexOf(index) < 0) p.pages.push(index);
    saveProgress(bookId, storyId, p);
  }
  function markHeard(bookId, storyId) {
    var p = progressOf(bookId, storyId);
    if (!p.heard) { p.heard = true; saveProgress(bookId, storyId, p); }
  }

  /* ------------------------------------------------------------------
     مفتاح واحد بس: هل لازم كل الأسئلة تكون صح، ولا يكفي إنه جرّبها؟
     غيّر السطر ده لـ false لو عايز الأسئلة تتعدّى بمجرد المحاولة.
     One switch: must every quiz question be right, or is trying enough?
     Set it to false to count a question as done once it has been tried.
     ------------------------------------------------------------------ */
  var QUIZ_MUST_BE_CORRECT = true;

  function activityKeys(story) {
    var out = [];
    if (story.parts) out.push('parts');
    if (story.order) out.push('order');
    if (story.odd) out.push('odd');
    return out;
  }

  function storyProgress(book, story) {
    var p = progressOf(book.id, story.id);
    var qCount = (story.quiz || []).length;
    var games = activityKeys(story);
    var qDone = QUIZ_MUST_BE_CORRECT ? p.correct.length : p.tried.length;
    var gDone = games.filter(function (k) { return p.acts.indexOf(k) !== -1; }).length;
    return {
      questionsLeft: Math.max(0, qCount - qDone),
      gamesLeft: Math.max(0, games.length - gDone),
      done: qDone + gDone,
      total: qCount + games.length
    };
  }

  /* الحكاية تخلص لما كل حاجة جواها تخلص — مش بزرار.
     A story is finished only when everything inside it is finished. */
  function isStoryFinished(book, story) {
    var r = storyProgress(book, story);
    return r.total > 0 && r.questionsLeft === 0 && r.gamesLeft === 0;
  }

  function wordsCount(n, one, two, many) {
    if (n === 1) return T(one);
    if (n === 2) return T(two);
    return T(many, { n: num(n) });
  }

  /* أقسام الحكاية وحالة كل قسم / the story's sections and how far each one is */
  function sectionState(book, story) {
    var p = progressOf(book.id, story.id);
    var pages = (story.pages || []).length;
    var qs = (story.quiz || []).length;
    var games = activityKeys(story).length;
    var seen = p.pages.filter(function (i) { return i < pages; }).length;
    return {
      pages: { done: Math.min(seen, pages), total: pages },
      watch: { done: p.heard ? 1 : 0, total: 1 },
      games: { done: Math.min(p.acts.length, games), total: games },
      quiz: { done: Math.min(p.correct.length, qs), total: qs }
    };
  }

  function fraction(st) {
    if (!st.total) return 1;
    return Math.max(0, Math.min(1, st.done / st.total));
  }

  /* أيقونتين فوق بعض: الأسود والأبيض تحت، والملون فوقه بيتكشف بالتدريج.
     Two copies of the icon: line art underneath, the coloured one on top,
     revealed by a clip that grows with progress (right in Arabic, left in English). */
  var SEC_ICONS = {
    pages: {
      mono: '<svg viewBox="0 0 48 48" fill="none" stroke="#3B2A1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="9" width="36" height="30" rx="6"/><circle cx="16.5" cy="19.5" r="3.2"/><path d="M8.5 33.5l8.5-8.5 6.5 6.5 5.5-5.5 9.5 9.5"/></svg>',
      col: '<svg viewBox="0 0 48 48" fill="none" stroke="#3B2A1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="9" width="36" height="30" rx="6" fill="#CFE9F7"/><circle cx="16.5" cy="19.5" r="3.2" fill="#F9C74F" stroke="none"/><path d="M8.5 33.5l8.5-8.5 6.5 6.5 5.5-5.5 9.5 9.5" fill="#8CC152" stroke="none"/><rect x="6" y="9" width="36" height="30" rx="6"/></svg>'
    },
    watch: {
      mono: '<svg viewBox="0 0 48 48" fill="none" stroke="#3B2A1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="9" width="36" height="30" rx="6"/><path d="M20 17.5l11 6.5-11 6.5z"/></svg>',
      col: '<svg viewBox="0 0 48 48" fill="none" stroke="#3B2A1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="9" width="36" height="30" rx="6" fill="#FDE8B8"/><path d="M20 17.5l11 6.5-11 6.5z" fill="#EFA82C" stroke="none"/><rect x="6" y="9" width="36" height="30" rx="6"/></svg>'
    },
    games: {
      mono: '<svg viewBox="0 0 48 48" fill="none" stroke="#3B2A1A" stroke-width="2.2" stroke-linejoin="round"><circle cx="14" cy="16" r="7"/><rect x="27" y="9" width="14" height="14" rx="3"/><path d="M24 28l9 14H15z"/></svg>',
      col: '<svg viewBox="0 0 48 48" fill="none" stroke="#3B2A1A" stroke-width="2.2" stroke-linejoin="round"><circle cx="14" cy="16" r="7" fill="#F2A6BE"/><rect x="27" y="9" width="14" height="14" rx="3" fill="#8CC152"/><path d="M24 28l9 14H15z" fill="#F9C74F"/></svg>'
    },
    quiz: {
      mono: '<svg viewBox="0 0 48 48" fill="none" stroke="#3B2A1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M41 22a15 15 0 0 1-15 15h-9l-8 6v-8.5A15 15 0 1 1 41 22z"/><path d="M19.5 18.5a4.6 4.6 0 1 1 6.8 4.1c-1.6 1-2.4 2-2.4 3.9"/><circle cx="24" cy="31" r="1.7" fill="#3B2A1A" stroke="none"/></svg>',
      col: '<svg viewBox="0 0 48 48" fill="none" stroke="#3B2A1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M41 22a15 15 0 0 1-15 15h-9l-8 6v-8.5A15 15 0 1 1 41 22z" fill="#FFF3D6"/><path d="M19.5 18.5a4.6 4.6 0 1 1 6.8 4.1c-1.6 1-2.4 2-2.4 3.9" stroke="#EFA82C"/><circle cx="24" cy="31" r="1.7" fill="#EFA82C" stroke="none"/></svg>'
    }
  };

  function clipFor(frac) {
    var pct = Math.round(Math.max(0, Math.min(1, frac)) * 100);
    return document.documentElement.dir === 'rtl'
      ? 'inset(0 0 0 ' + (100 - pct) + '%)'
      : 'inset(0 ' + (100 - pct) + '% 0 0)';
  }

  function sectionIcon(kind, frac) {
    var pair = SEC_ICONS[kind];
    if (!pair) return '';
    return '<span class="fico"><span class="bw">' + pair.mono + '</span>' +
      '<span class="col" style="clip-path:' + clipFor(frac) + '">' + pair.col + '</span></span>';
  }

  /* اللي فاضل في قسم واحد، بالكلام — بيختفي لما القسم يخلص
     What is left in one section, in words. Empty when the section is done. */
  function sectionLeftText(kind, st) {
    var left = st.total - st.done;
    if (st.total === 0 || left <= 0) return '';
    if (kind === 'pages') return T(left === 1 ? 'leftPOne' : 'leftP', { p: wordsCount(left, 'pOne', 'pTwo', 'pMany') });
    if (kind === 'watch') return T('leftWatch');
    if (kind === 'games') return T(left === 1 ? 'leftGOne' : 'leftG', { g: wordsCount(left, 'gOne', 'gTwo', 'gMany') });
    return T('leftQ', { q: wordsCount(left, 'qOne', 'qTwo', 'qMany') });
  }

  /* الغلاف بيلوّن ربع ربع: كل قسم يخلص = ربع الغلاف
     The cover colours in a quarter at a time: one finished section, one quarter. */
  function coverFraction(book, story) {
    var sec = sectionState(book, story);
    var kinds = ['pages', 'watch', 'games', 'quiz'];
    var done = 0;
    kinds.forEach(function (k) { if (fraction(sec[k]) >= 1) done++; });
    return done / kinds.length;
  }

  /* نسبة الحكاية نفسها: الأسئلة والألعاب — اللي بيفتح اللي بعدها
     The story's own fill: questions and games, the things that unlock the next one. */
  function storyFraction(book, story) {
    var sec = sectionState(book, story);
    var done = sec.quiz.done + sec.games.done;
    var total = sec.quiz.total + sec.games.total;
    return total ? done / total : 0;
  }

  /* اللي فاضل في الحكاية، بالكلام — عشان الكارت المقفول يقول الحقيقة
     What is actually left, in words, for the locked card. */
  function remainingText(book, story) {
    var r = storyProgress(book, story);
    if (r.total === 0) return L(story.subtitle) || T('comingSoonLine');
    if (r.questionsLeft === 0 && r.gamesLeft === 0) return T('allDone');
    var q = wordsCount(r.questionsLeft, 'qOne', 'qTwo', 'qMany');
    var g = wordsCount(r.gamesLeft, 'gOne', 'gTwo', 'gMany');
    if (r.questionsLeft > 0 && r.gamesLeft > 0) return T('leftAll', { q: q, g: g });
    if (r.questionsLeft > 0) return T('leftQ', { q: q });
    return T('leftG', { g: g });
  }

  /* ------------------------------------------------------------------
     المكان الوحيد اللي بيتأكد من كود الكتاب.
     دلوقتي بيتأكد على الجهاز نفسه من ملف codes.js (من غير سيرفر).
     لما يبقى فيه سيرفر: غيّر الدالة دي لوحدها وخليها تنده على السيرفر،
     وترجّع نفس الشكل: bookId لو الكود صح، أو null لو الكود غلط.
     The one place a book code is checked. Local for now: it compares
     against codes.js on the device. Later this becomes the server call,
     returning a bookId for a good code or null, and nothing else changes.
     ------------------------------------------------------------------ */
  function checkBookCode(input) {
    var typed = String(input || '').toUpperCase().replace(/[\s\-_]/g, '');
    if (!typed) return null;
    var list = window.BOOK_CODES || [];
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i].code || '').toUpperCase().replace(/[\s\-_]/g, '');
      if (c && c === typed) return list[i].bookId;
    }
    return null;
  }

  /* ---------- the shelf ---------- */
  function catalogue() { return window.BOOK_CODES || []; }
  function codeEntry(bookId) { return catalogue().filter(function (e) { return e.bookId === bookId; })[0] || null; }
  function contentBook(id) { return C.books.filter(function (b) { return b.id === id; })[0] || null; }
  function storyLocked(book, story) {
    var list = (book && book.stories) || [];
    var i = list.indexOf(story);
    if (i <= 0) return false;
    return !isStoryFinished(book, list[i - 1]);
  }

  function applyLang(v) {
    lang = v;
    var h = document.documentElement;
    h.lang = v;
    h.dir = v === 'ar' ? 'rtl' : 'ltr';
    h.classList.toggle('is-ar', v === 'ar');
  }

  function T(key, vars) {
    var pack = (C.ui[lang] || C.ui.en || {});
    var s = pack[key];
    if (s == null) s = (C.ui.en || {})[key];
    if (s == null) s = '';
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }

  /* localised field of a {ar,en} object, with a friendly fallback */
  function L(o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[lang] || o.en || o.ar || '';
  }
  function hasL(o) { return !!(o && ((o[lang] && String(o[lang]).trim()) || (o.en && String(o.en).trim()) || (o.ar && String(o.ar).trim()))); }

  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function num(n) {
    var s = String(n);
    if (lang !== 'ar') return s;
    return s.replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function h(html) { var t = document.createElement('template'); t.innerHTML = String(html).trim(); return t.content.firstElementChild; }
  function mount(node) { APP.innerHTML = ''; APP.appendChild(node); window.scrollTo(0, 0); }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

  /* ---------- icons ---------- */
  var I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.1"/><path d="M19.2 14.6a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.9 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.3l-.1.1a2 2 0 1 1-2.8-2.9l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.9-2.8l.1.1a1.7 1.7 0 0 0 2.9-1.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.9l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.6 1.1z"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="8.5" cy="10" r="1.6" fill="currentColor" stroke="none"/><path d="M4 17l4.5-4.5 3.5 3.5 3-3L20 17"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.87l10-6.5a1 1 0 0 0 0-1.74l-10-6.5A1 1 0 0 0 8 5.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1.6"/><rect x="13.5" y="5" width="4" height="14" rx="1.6"/></svg>',
    shapes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><circle cx="7.5" cy="7.5" r="3.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><path d="M12 13.5l4 7H8z"/><circle cx="17.5" cy="17.5" r="3"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H8l-4 3v-4.5A8 8 0 1 1 21 12z"/><path d="M9.8 9.6a2.3 2.3 0 1 1 3.4 2.1c-.8.5-1.2 1-1.2 1.9"/><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4.5 4.5L19 7"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v14H6.5A2.5 2.5 0 0 0 4 19.5z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20v4H6.5A2.5 2.5 0 0 1 4 19.5z"/></svg>',
    bee: '<svg viewBox="0 0 100 100" fill="none"><ellipse cx="34" cy="30" rx="15" ry="9" transform="rotate(-28 34 30)" fill="#fff" stroke="#3B2A1A" stroke-width="4"/><ellipse cx="66" cy="30" rx="15" ry="9" transform="rotate(28 66 30)" fill="#fff" stroke="#3B2A1A" stroke-width="4"/><ellipse cx="50" cy="60" rx="25" ry="28" fill="#FFC93C" stroke="#3B2A1A" stroke-width="4"/><path d="M28 53h44M26 68h48" stroke="#3B2A1A" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="28" r="14" fill="#4A3220"/><circle cx="44" cy="26" r="4" fill="#fff"/><circle cx="56" cy="26" r="4" fill="#fff"/><path d="M44 12l-5-7M56 12l5-7" stroke="#4A3220" stroke-width="3.4" stroke-linecap="round"/></svg>',
    flower: '<svg viewBox="0 0 100 100" fill="none"><g stroke="#3B2A1A" stroke-width="4"><ellipse cx="50" cy="22" rx="13" ry="18" fill="#F7A8C0"/><ellipse cx="50" cy="78" rx="13" ry="18" fill="#F7A8C0"/><ellipse cx="22" cy="50" rx="18" ry="13" fill="#F7A8C0"/><ellipse cx="78" cy="50" rx="18" ry="13" fill="#F7A8C0"/><ellipse cx="31" cy="31" rx="12" ry="15" transform="rotate(-45 31 31)" fill="#F7A8C0"/><ellipse cx="69" cy="69" rx="12" ry="15" transform="rotate(-45 69 69)" fill="#F7A8C0"/><ellipse cx="69" cy="31" rx="12" ry="15" transform="rotate(45 69 31)" fill="#F7A8C0"/><ellipse cx="31" cy="69" rx="12" ry="15" transform="rotate(45 31 69)" fill="#F7A8C0"/><circle cx="50" cy="50" r="13" fill="#FFC93C"/></g></svg>',
    hex: '<svg viewBox="0 0 100 100" fill="none"><polygon points="50,10 87,31 87,69 50,90 13,69 13,31" fill="#FFD98A" stroke="#3B2A1A" stroke-width="4" stroke-linejoin="round"/></svg>',
    circle: '<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="38" fill="#A8D5F2" stroke="#3B2A1A" stroke-width="4"/></svg>',
    drop: '<svg viewBox="0 0 100 100" fill="none"><path d="M50 10c14 22 30 34 30 50a30 30 0 0 1-60 0c0-16 16-28 30-50z" fill="#FFC93C" stroke="#3B2A1A" stroke-width="4"/></svg>'
  };

  function topbar(title, backHash, withSettings) {
    var bar = h('<div class="topbar"></div>');
    if (backHash) {
      var b = h('<button class="iconbtn icon-back" aria-label="' + esc(T('back')) + '">' + I.back + '</button>');
      b.addEventListener('click', function () { go(backHash); });
      bar.appendChild(b);
    } else {
      bar.appendChild(h('<span class="spacer52"></span>'));
    }
    bar.appendChild(h('<h1>' + esc(title) + '</h1>'));
    if (withSettings === false) {
      bar.appendChild(h('<span class="spacer52"></span>'));
    } else {
      var s = h('<button class="iconbtn" aria-label="' + esc(T('settings')) + '">' + I.gear + '</button>');
      s.addEventListener('click', function () { go('#/settings'); });
      bar.appendChild(s);
    }
    return bar;
  }

  function storyCountLabel(n) {
    if (lang === 'ar') return n === 1 ? T('storiesOne') : (n === 2 ? T('storiesTwo') : T('storiesMany', { n: num(n) }));
    return n === 1 ? T('storiesOne') : T('storiesMany', { n: num(n) });
  }

  /* ---------- screens ---------- */
  function viewLanguage() {
    var sc = h('<div class="screen"></div>');
    var wrap = h('<div class="langwrap"></div>');
    wrap.appendChild(h('<img class="logo" src="icons/icon-192.png" alt="">'));
    wrap.appendChild(h('<div class="center"><h1>' + esc(T('chooseLanguage')) + '</h1>' +
      '<p class="muted" style="margin-top:6px">' + esc(T('chooseLanguageSub')) + '</p></div>'));
    ['ar', 'en'].forEach(function (l) {
      var name = l === 'ar' ? C.ui.ar.langArName : C.ui.en.langEnName;
      var sub = l === 'ar' ? C.ui.ar.langArSub : C.ui.en.langEnSub;
      var card = h('<button class="langcard' + (lang === l ? ' on' : '') + '" data-lang="' + l + '" lang="' + l + '" dir="' + (l === 'ar' ? 'rtl' : 'ltr') + '">' +
        '<span class="nm">' + esc(name) + '</span><span class="sub">' + esc(sub) + '</span></button>');
      card.addEventListener('click', function () {
        saveLang(l);
        applyLang(l);
        go(unlockedBooks().length ? '#/library' : '#/unlock');
      });
      wrap.appendChild(card);
    });
    sc.appendChild(wrap);
    return sc;
  }

  function viewLibrary() {
    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(T('libraryTitle'), null));
    sc.appendChild(h('<div class="hero"><p class="tag">' + esc(T('tagline')) + '</p>' +
      '<p class="muted">' + esc(T('librarySub')) + '</p></div>'));

    var list = h('<div class="stack"></div>');
    var entries = catalogue();
    entries.forEach(function (entry) {
      var book = contentBook(entry.bookId);
      var open = isBookUnlocked(entry.bookId);
      var soon = !!entry.soon;
      var title = (entry.title && L(entry.title)) || (book && L(book.title)) || '';
      var sub = book ? L(book.subtitle) : T('comingSoonLine');
      var cover = book ? '<img src="' + esc(book.cover) + '" alt="">' : '<div class="coverph">' + I.book + '</div>';
      var chip;
      if (soon) chip = '<span class="chip soon">' + esc(T('soon')) + '</span>';
      else if (open) chip = '<span class="chip">' + esc(T('open')) + '</span>';
      else chip = '<span class="chip lock">' + I.lock + esc(T('locked')) + '</span>';
      var line = (!open && !soon) ? '<div class="s">' + esc(T('lockedBookLine')) + '</div>' : '';
      var card = h('<button class="bookcard' + (open ? '' : ' locked') + '">' + cover +
        '<div class="grow"><div class="t">' + esc(title) + '</div>' +
        '<div class="s">' + esc(sub) + '</div>' + line + chip + '</div></button>');
      card.addEventListener('click', function () {
        if (soon) return;
        if (!open) { go('#/unlock/' + entry.bookId); return; }
        go('#/book/' + entry.bookId);
      });
      list.appendChild(card);
    });
    if (!entries.length) list.appendChild(h('<div class="coming">' + esc(T('noteMissing')) + '</div>'));
    list.appendChild(h('<div class="coming">' + esc(T('moreBooks')) + '</div>'));
    sc.appendChild(list);
    return sc;
  }

  /* ---------- asking for a book code ---------- */
  function viewUnlock(bookId) {
    var entry = bookId ? codeEntry(bookId) : null;
    var book = entry ? contentBook(entry.bookId) : null;
    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(T('unlockTitle'), bookId ? '#/library' : null, true));

    var wrap = h('<div class="unlockwrap"></div>');
    wrap.appendChild(h('<div class="lockbadge">' + I.lock + '</div>'));
    var head = entry
      ? T('unlockForBook', { book: (entry.title && L(entry.title)) || (book && L(book.title)) || '' })
      : T('unlockHello');
    wrap.appendChild(h('<h1 class="center">' + esc(head) + '</h1>'));
    wrap.appendChild(h('<p class="muted center">' + esc(T('unlockHelloSub')) + '</p>'));

    var form = h('<div class="codebox"><input id="codeinput" class="codeinput" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="' +
      esc(T('codePlaceholder')) + '" aria-label="' + esc(T('unlockTitle')) + '"><div class="feedback hidden" id="codeerr"></div></div>');
    wrap.appendChild(form);
    var btn = h('<button class="bigbtn">' + esc(T('unlockBtn')) + '</button>');
    wrap.appendChild(btn);
    var linkRow = h('<div class="center" style="margin-top:6px"><button class="linkbtn">' + esc(T('seeLibrary')) + '</button></div>');
    wrap.appendChild(linkRow);
    sc.appendChild(wrap);

    var input = form.querySelector('#codeinput');
    var err = form.querySelector('#codeerr');
    function submit() {
      var id = checkBookCode(input.value);
      if (!id) {
        err.className = 'feedback oops';
        err.textContent = T('unlockError');
        input.focus();
        input.select();
        return;
      }
      unlockBook(id);
      go(contentBook(id) ? '#/book/' + id : '#/library');
    }
    btn.addEventListener('click', submit);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
    linkRow.querySelector('.linkbtn').addEventListener('click', function () { go('#/library'); });
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 200);
    return sc;
  }

  function viewLockedStory(book, story) {
    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(L(story.title), '#/book/' + book.id));
    sc.appendChild(h('<div class="lockstate"><div class="lockbadge">' + I.lock + '</div>' +
      '<h2>' + esc(T('storyLockedTitle')) + '</h2>' +
      '<p class="muted">' + esc(remainingText(book, story)) + '</p></div>'));
    var b = h('<button class="bigbtn">' + esc(T('back')) + '</button>');
    b.addEventListener('click', function () { go('#/book/' + book.id); });
    sc.appendChild(b);
    return sc;
  }

  function findBook(id) { return C.books.filter(function (b) { return b.id === id; })[0] || null; }
  function findStory(book, id) { return ((book && book.stories) || []).filter(function (s) { return s.id === id; })[0] || null; }

  function viewBook(bookId) {
    if (!isBookUnlocked(bookId)) return viewUnlock(bookId);
    var book = findBook(bookId);
    if (!book) {
      var sc0 = h('<div class="screen"></div>');
      sc0.appendChild(topbar(T('libraryTitle'), '#/library'));
      sc0.appendChild(h('<div class="coming">' + esc(T('comingSoonLine')) + '</div>'));
      return sc0;
    }
    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(L(book.title), '#/library'));

    var heroEl = h('<div class="storyhero"><img src="' + esc(book.cover) + '" alt="">' +
      '<div class="cap"><div class="t">' + esc(L(book.title)) + '</div>' +
      '<div class="s">' + esc(L(book.subtitle)) + '</div></div></div>');
    sc.appendChild(heroEl);

    var list = h('<div class="stack"></div>');
    (book.stories || []).forEach(function (story) {
      var locked = storyLocked(book, story);
      var prog = storyProgress(book, story);
      var done = isStoryFinished(book, story);
      var list0 = book.stories || [];
      var prev = list0.indexOf(story) > 0 ? list0[list0.indexOf(story) - 1] : null;
      /* المقفول بيقول اللي فاضل في الحكاية اللي قبله — ده سبب القفل
         A locked story says what is left in the story before it, the reason it is locked. */
      var sub = (locked && prev) ? remainingText(book, prev) : L(story.subtitle);
      var extra = '';
      var chip = locked
        ? '<span class="chip lock">' + I.lock + esc(T('locked')) + '</span>'
        : (done ? '<span class="chip">' + esc(T('storyDoneChip')) + '</span>' : '<span class="chip">' + esc(T('open')) + '</span>');
      var cov = story.cover || book.cover;
      var card = h('<button class="bookcard' + (locked ? ' locked' : '') + '">' +
        '<span class="coverfill"><img class="bw" src="' + esc(cov) + '" alt="">' +
        '<img class="col" src="' + esc(cov) + '" alt="" style="clip-path:' + clipFor(storyFraction(book, story)) + '"></span>' +
        '<div class="grow"><div class="t">' + esc(L(story.title)) + '</div>' +
        '<div class="s">' + esc(sub) + '</div>' + extra + chip + '</div></button>');
      card.addEventListener('click', function () { go('#/story/' + book.id + '/' + story.id); });
      list.appendChild(card);
    });
    list.appendChild(h('<div class="coming">' + esc(T('moreStories')) + '</div>'));
    sc.appendChild(list);
    return sc;
  }

  function viewStory(bookId, storyId) {
    if (!isBookUnlocked(bookId)) return viewUnlock(bookId);
    var book = findBook(bookId), story = findStory(book, storyId);
    if (!story) { go('#/library'); return h('<div></div>'); }
    if (storyLocked(book, story)) return viewLockedStory(book, story);
    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(L(story.title), '#/book/' + book.id));

    var heroSrc = story.cover || book.cover;
    sc.appendChild(h('<div class="storyhero"><span class="herofill">' +
      '<img class="bw" src="' + esc(heroSrc) + '" alt="">' +
      '<img class="col" src="' + esc(heroSrc) + '" alt="" style="clip-path:' + clipFor(coverFraction(book, story)) + '"></span>' +
      '<div class="cap"><div class="t">' + esc(L(story.title)) + '</div>' +
      '<div class="s">' + esc(L(story.subtitle)) + '</div></div></div>'));

    var base = '#/story/' + book.id + '/' + story.id;
    var tiles = h('<div class="tiles"></div>');
    var sec = sectionState(book, story);
    var defs = [
      { cls: 'c1', kind: 'pages', label: T('tileColors'), hash: base + '/colors' },
      { cls: 'c2', kind: 'watch', label: T('tileWatch'), hash: base + '/watch' },
      { cls: 'c3', kind: 'games', label: T('tileActivities'), hash: base + '/activities' },
      { cls: 'c4', kind: 'quiz', label: T('tileQuiz'), hash: base + '/quiz' }
    ];
    defs.forEach(function (d) {
      var st = sec[d.kind];
      var left = sectionLeftText(d.kind, st);
      var fr = fraction(st);
      var b = h('<button class="tile ' + d.cls + '">' +
        '<span class="tintfill" style="clip-path:' + clipFor(fr) + '"></span>' +
        sectionIcon(d.kind, fr) +
        '<span class="lbl">' + esc(d.label) + '</span>' +
        (left ? '<span class="left">' + esc(left) + '</span>' : '') + '</button>');
      b.addEventListener('click', function () { go(d.hash); });
      tiles.appendChild(b);
    });
    sc.appendChild(tiles);
    return sc;
  }

  function viewSettings() {
    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(T('settings'), '#/library', false));

    var langBox = h('<div class="stack"><h2>' + esc(T('language')) + '</h2><div class="setrow"></div></div>');
    var row = langBox.querySelector('.setrow');
    [['ar', C.ui.ar.langArName], ['en', C.ui.en.langEnName]].forEach(function (pair) {
      var b = h('<button class="setlang' + (lang === pair[0] ? ' on' : '') + '" lang="' + pair[0] + '" dir="' + (pair[0] === 'ar' ? 'rtl' : 'ltr') + '">' + esc(pair[1]) + '</button>');
      b.addEventListener('click', function () { saveLang(pair[0]); applyLang(pair[0]); render(); });
      row.appendChild(b);
    });
    sc.appendChild(langBox);

    sc.appendChild(h('<div class="stack" style="margin-top:22px"><h2>' + esc(T('aboutTitle')) + '</h2>' +
      '<div class="infobox"><p>' + esc(T('about1')) + '</p><p>' + esc(T('about2')) + '</p><p>' + esc(T('about3')) + '</p></div></div>'));
    return sc;
  }

  /* ---------- coloured pages (swipeable) ---------- */
  function viewColors(bookId, storyId) {
    var book = findBook(bookId), story = findStory(book, storyId);
    if (!story) { go('#/library'); return h('<div></div>'); }
    var pages = story.pages || [];
    var base = '#/story/' + book.id + '/' + story.id;
    var sc = h('<div class="screen flush"></div>');

    var bar = h('<div class="overlaybar"></div>');
    var back = h('<button class="iconbtn icon-back" aria-label="' + esc(T('back')) + '">' + I.back + '</button>');
    back.addEventListener('click', function () { go(base); });
    var counter = h('<span class="chipdark"></span>');
    bar.appendChild(back); bar.appendChild(counter);
    sc.appendChild(bar);

    if (!pages.length) {
      sc.appendChild(h('<div class="center" style="color:#fff;padding:40px 24px">' + esc(T('noteMissing')) + '</div>'));
      return sc;
    }

    var gal = h('<div class="gallery"></div>');
    pages.forEach(function (p) {
      gal.appendChild(h('<div class="slide"><img src="' + esc(p.src) + '" alt=""><div class="cap">' + esc(L(p.caption)) + '</div></div>'));
    });
    sc.appendChild(gal);

    var bar2 = h('<div class="galbar"><div class="dots"></div></div>');
    var dots = bar2.querySelector('.dots');
    pages.forEach(function () { dots.appendChild(h('<span class="dot"></span>')); });
    sc.appendChild(bar2);
    sc.appendChild(h('<div class="hintline">' + esc(T('colorsHint')) + '</div>'));

    function sync() {
      var w = gal.clientWidth || 1;
      var i = Math.round(Math.abs(gal.scrollLeft) / w);
      i = Math.max(0, Math.min(pages.length - 1, i));
      counter.textContent = num(i + 1) + ' / ' + num(pages.length);
      Array.prototype.forEach.call(dots.children, function (d, k) { d.classList.toggle('on', k === i); });
      markPage(book.id, story.id, i);
    }
    gal.addEventListener('scroll', function () { window.clearTimeout(gal._t); gal._t = window.setTimeout(sync, 60); }, { passive: true });
    setTimeout(sync, 30);
    return sc;
  }

  /* ---------- video & story ---------- */
  function viewWatch(bookId, storyId) {
    var book = findBook(bookId), story = findStory(book, storyId);
    if (!story) { go('#/library'); return h('<div></div>'); }
    var base = '#/story/' + book.id + '/' + story.id;
    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(L(story.title), base));

    var hasVideo = !!(window.VIDEO && window.VIDEO.available);
    if (!hasVideo && !story.audio) {
      sc.appendChild(h('<div class="lockstate"><div class="lockbadge">' + I.book + '</div>' +
        '<h2>' + esc(T('noteMissing')) + '</h2></div>'));
      return sc;
    }
    var player = h('<div class="player"></div>');
    var media;
    if (hasVideo) {
      media = document.createElement('video');
      media.src = story.video;
      media.poster = story.cover;
      media.setAttribute('playsinline', '');
      media.preload = 'metadata';
      player.appendChild(media);
    } else {
      player.appendChild(h('<img class="poster" src="' + esc(story.cover) + '" alt="">'));
      media = document.createElement('audio');
      media.src = story.audio;
      media.preload = 'metadata';
      player.appendChild(media);
    }
    player.appendChild(h('<div class="shade"></div>'));

    var playbtn = h('<button class="playbtn" aria-label="' + esc(T('play')) + '"><span class="disc">' + I.play + '</span></button>');
    player.appendChild(playbtn);

    var plbar = h('<div class="plbar">' +
      '<span class="pill">' + esc(T(hasVideo ? 'tileWatch' : 'storyAudio')) + '</span>' +
      '<div class="track"><div class="fill"></div></div>' +
      '<div class="ptime"><span class="cur">0:00</span><span class="dur">' + esc(L(story.duration) || '') + '</span></div></div>');
    player.appendChild(plbar);
    sc.appendChild(player);

    var fill = plbar.querySelector('.fill'), cur = plbar.querySelector('.cur'), dur = plbar.querySelector('.dur');
    var track = plbar.querySelector('.track');

    function fmt(s) {
      if (!isFinite(s) || s < 0) s = 0;
      var t = Math.round(s), m = Math.floor(t / 60), r = t % 60;
      return num(m) + ':' + (r < 10 ? '0' + num(r) : num(r));
    }
    function paint() {
      var d = media.duration || 0, c = media.currentTime || 0;
      fill.style.width = (d ? (c / d) * 100 : 0) + '%';
      cur.textContent = fmt(c);
      if (d) dur.textContent = fmt(d);
    }
    media.addEventListener('timeupdate', paint);
    media.addEventListener('loadedmetadata', paint);
    media.addEventListener('play', function () { playbtn.classList.add('playing'); playbtn.querySelector('.disc').innerHTML = I.pause; });
    media.addEventListener('pause', function () { playbtn.classList.remove('playing'); playbtn.querySelector('.disc').innerHTML = I.play; });
    media.addEventListener('ended', function () {
      playbtn.classList.remove('playing');
      playbtn.querySelector('.disc').innerHTML = I.play;
      markHeard(book.id, story.id);
    });
    playbtn.addEventListener('click', function () {
      if (media.paused) { media.play().catch(function () {}); } else { media.pause(); }
    });
    track.addEventListener('click', function (ev) {
      if (!media.duration) return;
      var r = track.getBoundingClientRect();
      var frac = (ev.clientX - r.left) / r.width;
      if (document.documentElement.dir === 'rtl') frac = 1 - frac;
      media.currentTime = Math.max(0, Math.min(media.duration, frac * media.duration));
      paint();
    });
    sc.appendChild(h('<div class="note" style="margin-top:14px">' + esc(T('watchNote')) + '</div>'));

    var ch = h('<div class="chapters"><h2 style="margin-top:10px">' + esc(T('storyText')) + '</h2></div>');
    (story.chapters || []).forEach(function (c) {
      if (!hasL(c.text)) return;
      ch.appendChild(h('<div class="chapter"><h3>' + esc(L(c.heading)) + '</h3><p>' + esc(L(c.text)) + '</p></div>'));
    });
    if (!ch.children.length) ch.appendChild(h('<div class="coming">' + esc(T('noteMissing')) + '</div>'));
    sc.appendChild(ch);
    return sc;
  }

  /* ---------- activities ---------- */
  function actList(story) {
    var out = [];
    if (story.parts) out.push({ type: 'parts', t: T('actParts'), s: T('actPartsSub'), icon: I.bee });
    if (story.order) out.push({ type: 'order', t: T('actOrder'), s: T('actOrderSub'), icon: I.hex });
    if (story.odd) out.push({ type: 'odd', t: T('actOdd'), s: T('actOddSub'), icon: I.shapes });
    return out;
  }

  function viewActivities(bookId, storyId) {
    var book = findBook(bookId), story = findStory(book, storyId);
    if (!story) { go('#/library'); return h('<div></div>'); }
    var base = '#/story/' + book.id + '/' + story.id;
    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(T('tileActivities'), base));
    sc.appendChild(h('<p class="muted" style="margin-bottom:14px">' + esc(T('activitiesIntro')) + '</p>'));

    var list = h('<div class="stack"></div>');
    var acts = actList(story);
    if (!acts.length) list.appendChild(h('<div class="coming">' + esc(T('noteMissing')) + '</div>'));
    acts.forEach(function (a) {
      var card = h('<button class="actcard"><span class="ico">' + a.icon + '</span>' +
        '<span class="grow"><span class="t">' + esc(a.t) + '</span><br><span class="s">' + esc(a.s) + '</span></span></button>');
      card.addEventListener('click', function () { go(base + '/activities/' + a.type); });
      list.appendChild(card);
    });
    sc.appendChild(list);
    return sc;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function feedbackBar() {
    var el = h('<div class="feedback hidden"></div>');
    el.say = function (kind, text) {
      el.className = 'feedback ' + kind;
      el.textContent = text;
      el.classList.remove('hidden');
    };
    el.clear = function () { el.classList.add('hidden'); };
    return el;
  }

  /* game 1 — tap Bee's parts */
  function viewParts(bookId, storyId) {
    var book = findBook(bookId), story = findStory(book, storyId);
    if (!story || !story.parts) { go('#/library'); return h('<div></div>'); }
    var base = '#/story/' + book.id + '/' + story.id;
    var parts = story.parts;
    var uniq = [];
    parts.spots.forEach(function (s) { if (!uniq.some(function (x) { return x.id === s.id; })) uniq.push(s); });
    var order = shuffle(uniq);
    var step = 0;

    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(T('actParts'), base + '/activities'));
    var prompt = h('<div class="promptbar"></div>');
    sc.appendChild(prompt);
    var wrap = h('<div class="hotwrap"><img src="' + esc(parts.image) + '" alt=""></div>');
    var fb = feedbackBar();
    sc.appendChild(wrap);
    sc.appendChild(h('<div style="height:12px"></div>'));
    sc.appendChild(fb);

    function paintPrompt() {
      if (step >= order.length) {
        prompt.textContent = T('correct');
        return;
      }
      prompt.textContent = T('promptPart', { part: T(order[step].key) });
    }

    order.forEach(function (spot) {
      var b = h('<button class="hot" aria-label="' + esc(T(spot.key)) + '"></button>');
      b.style.left = (spot.x * 100) + '%';
      b.style.top = (spot.y * 100) + '%';
      b.style.width = (spot.r * 200) + '%';
      b.style.height = (spot.r * 200 * 0.5625) + '%';
      b.style.aspectRatio = '1';
      b.dataset.spot = spot.id;
      b.addEventListener('click', function () {
        if (b.classList.contains('found')) return;
        if (order[step] && spot.id === order[step].id) {
          Array.prototype.forEach.call(wrap.querySelectorAll('.hot'), function (el2) {
            if (el2.dataset.spot === spot.id && !el2.classList.contains('found')) {
              el2.classList.add('found');
              el2.appendChild(h('<span class="tag">' + esc(T(spot.key)) + '</span>'));
            }
          });
          fb.say('good', T('correct'));
          step++;
          paintPrompt();
          if (step >= order.length) {
            markActivity(book.id, story.id, 'parts');
            var next = h('<button class="bigbtn" style="margin-top:12px">' + esc(T('next')) + '</button>');
            next.addEventListener('click', function () { go(base + '/activities'); });
            sc.appendChild(next);
          }
        } else {
          b.classList.add('shake');
          setTimeout(function () { b.classList.remove('shake'); }, 420);
          fb.say('oops', T('tryAgain'));
          setTimeout(function () { fb.clear(); }, 1600);
        }
      });
      wrap.appendChild(b);
    });
    paintPrompt();
    return sc;
  }

  /* game 2 — put the honey journey in order */
  function viewOrder(bookId, storyId) {
    var book = findBook(bookId), story = findStory(book, storyId);
    if (!story || !story.order) { go('#/library'); return h('<div></div>'); }
    var base = '#/story/' + book.id + '/' + story.id;
    var steps = story.order;
    var placed = [];
    var pool = shuffle(steps.map(function (_, i) { return i; }));

    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(T('actOrder'), base + '/activities'));
    var prompt = h('<div class="promptbar">' + esc(T('promptOrder')) + '</div>');
    sc.appendChild(prompt);
    var slots = h('<div class="slotrow" style="margin:12px 0 16px"></div>');
    sc.appendChild(slots);
    var list = h('<div class="stack"></div>');
    sc.appendChild(list);
    var fb = feedbackBar();
    sc.appendChild(h('<div style="height:12px"></div>'));
    sc.appendChild(fb);

    function paint() {
      slots.innerHTML = '';
      steps.forEach(function (_, i) {
        slots.appendChild(h('<div class="slot' + (i < placed.length ? ' on' : '') + '">' + num(i + 1) + '</div>'));
      });
      list.innerHTML = '';
      pool.forEach(function (idx) {
        if (placed.indexOf(idx) !== -1) return;
        var b = h('<button class="stepbtn"><span class="num">•</span><span class="txt">' + esc(L(steps[idx])) + '</span></button>');
        b.addEventListener('click', function () {
          if (idx === placed.length) {
            placed.push(idx);
            fb.say('good', T('correct'));
            paint();
            if (placed.length === steps.length) {
              markActivity(book.id, story.id, 'order');
              prompt.textContent = T('orderDone');
              var next = h('<button class="bigbtn" style="margin-top:6px">' + esc(T('next')) + '</button>');
              next.addEventListener('click', function () { go(base + '/activities'); });
              sc.appendChild(next);
            }
          } else {
            b.classList.add('shake');
            setTimeout(function () { b.classList.remove('shake'); }, 420);
            fb.say('oops', T('tryAgain'));
            setTimeout(function () { fb.clear(); }, 1600);
          }
        });
        list.appendChild(b);
      });
      placed.forEach(function (idx, k) {
        list.appendChild(h('<div class="stepbtn done"><span class="num">' + num(k + 1) + '</span><span class="txt">' + esc(L(steps[idx])) + '</span></div>'));
      });
    }
    paint();
    return sc;
  }

  /* game 3 — odd one out */
  function viewOdd(bookId, storyId) {
    var book = findBook(bookId), story = findStory(book, storyId);
    if (!story || !story.odd || !story.odd.length) { go('#/library'); return h('<div></div>'); }
    var base = '#/story/' + book.id + '/' + story.id;
    var rounds = story.odd;
    var r = 0;

    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(T('actOdd'), base + '/activities'));
    var prompt = h('<div class="promptbar"></div>');
    sc.appendChild(prompt);
    var grid = h('<div class="oddgrid" style="margin-top:14px"></div>');
    sc.appendChild(grid);
    var fb = feedbackBar();
    sc.appendChild(h('<div style="height:12px"></div>'));
    sc.appendChild(fb);

    function paint() {
      grid.innerHTML = '';
      fb.clear();
      prompt.textContent = T('promptOdd') + ' · ' + T('roundOf', { i: num(r + 1), n: num(rounds.length) });
      rounds[r].items.forEach(function (shape, i) {
        var b = h('<button class="oddbtn" aria-label="' + esc(shape) + '">' + (I[shape] || I.circle) + '</button>');
        b.addEventListener('click', function () {
          if (b.classList.contains('right')) return;
          if (i === rounds[r].answer) {
            b.classList.add('right');
            fb.say('good', T('correct'));
            if (r + 1 < rounds.length) {
              var next = h('<button class="bigbtn" style="margin-top:6px">' + esc(T('next')) + '</button>');
              next.addEventListener('click', function () { r++; paint(); });
              sc.appendChild(next);
            } else {
              markActivity(book.id, story.id, 'odd');
              prompt.textContent = T('oddDone');
              var back = h('<button class="bigbtn" style="margin-top:6px">' + esc(T('next')) + '</button>');
              back.addEventListener('click', function () { go(base + '/activities'); });
              sc.appendChild(back);
            }
          } else {
            b.classList.add('shake', 'wrong');
            setTimeout(function () { b.classList.remove('shake'); }, 420);
            fb.say('oops', T('tryAgain'));
          }
        });
        grid.appendChild(b);
      });
    }
    paint();
    return sc;
  }

  /* ---------- quiz ---------- */
  function viewQuiz(bookId, storyId) {
    var book = findBook(bookId), story = findStory(book, storyId);
    if (!story) { go('#/library'); return h('<div></div>'); }
    var base = '#/story/' + book.id + '/' + story.id;
    var qs = story.quiz || [];
    var sc = h('<div class="screen"></div>');
    sc.appendChild(topbar(T('tileQuiz'), base));

    if (!qs.length) {
      sc.appendChild(h('<div class="coming">' + esc(T('noteMissing')) + '</div>'));
      return sc;
    }

    var body = h('<div></div>');
    sc.appendChild(body);
    var idx = 0;
    var tries = 0;

    /* أول سؤال لسه مش صح / the first question not answered correctly yet */
    function nextUnanswered() {
      var p = progressOf(book.id, story.id);
      for (var i = 0; i < qs.length; i++) {
        if (p.correct.indexOf(i) === -1) return i;
      }
      return -1;
    }

    function done() {
      body.innerHTML = '';
      var left = remainingText(book, story);
      var box = h('<div class="qcard center" style="margin-top:20px">' +
        '<div style="width:76px;height:76px;margin:0 auto">' + I.bee + '</div>' +
        '<h2 style="margin-top:8px">' + esc(T('quizDone')) + '</h2>' +
        '<p class="muted" style="margin-top:6px">' + esc(left) + '</p></div>');
      var back = h('<button class="bigbtn quiet" style="margin-top:16px">' + esc(T('back')) + '</button>');
      back.addEventListener('click', function () { go(base); });
      body.appendChild(box);
      body.appendChild(back);
    }

    function paint() {
      idx = nextUnanswered();
      if (idx === -1) { done(); return; }
      tries = 0;
      var q = qs[idx];
      var p = progressOf(book.id, story.id);
      body.innerHTML = '';

      var dots = h('<div class="qdots"></div>');
      qs.forEach(function (_, k) {
        var cls = p.correct.indexOf(k) !== -1 ? ' done' : (k === idx ? ' on' : '');
        dots.appendChild(h('<span class="qdot' + cls + '"></span>'));
      });
      body.appendChild(dots);

      var card = h('<div class="qcard"><div class="q">' + esc(L(q.q)) + '</div><div class="opts"></div></div>');
      var opts = card.querySelector('.opts');
      var letters = ['١', '٢', '٣', '٤'];
      q.options.forEach(function (o, k) {
        var b = h('<button class="opt"><span class="mark">' + (lang === 'ar' ? letters[k] : String.fromCharCode(65 + k)) + '</span>' +
          '<span>' + esc(L(o)) + '</span></button>');
        b.addEventListener('click', function () { choose(k, b, opts, q); });
        opts.appendChild(b);
      });
      body.appendChild(card);
      var fb = feedbackBar();
      body.appendChild(h('<div style="height:12px"></div>'));
      body.appendChild(fb);
    }

    /* غلط؟ جرّب تاني على طول. صح؟ بنكمّل.
       Wrong? try again right here. Right? move on. */
    function choose(k, btn, opts, q) {
      var fb = body.querySelector('.feedback');
      if (!fb) return;
      if (k === q.answer) {
        markQuestion(book.id, story.id, idx, true);
        btn.classList.add('right');
        fb.say('good', T('correct') + '\n' + L(q.explain));
        Array.prototype.forEach.call(opts.children, function (c) { c.disabled = true; });
        var b = h('<button class="bigbtn" style="margin-top:14px">' + esc(T('next')) + '</button>');
        b.addEventListener('click', paint);
        body.appendChild(b);
      } else {
        tries++;
        markQuestion(book.id, story.id, idx, false);
        btn.classList.add('wrong');
        btn.disabled = true;
        fb.say('oops', tries >= 2 ? T('tryAgain') + '\n' + T('quizHintMore') : T('tryAgain'));
      }
    }

    paint();
    return sc;
  }

  /* ---------- router ---------- */
  function segs() {
    return location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  }

  function render() {
    var s = segs();
    var view = null;

    if (!lang) {
      view = viewLanguage();
    } else if (s[0] === 'language') {
      view = viewLanguage();
    } else if (s[0] === 'unlock') {
      view = viewUnlock(s[1]);
    } else if (s[0] === 'settings') {
      view = viewSettings();
    } else if (s[0] === 'book' && s[1]) {
      view = viewBook(s[1]);
    } else if (s[0] === 'story' && s[1] && s[2]) {
      var b = s[1], st = s[2], sub = s[3], act = s[4];
      if (!sub) view = viewStory(b, st);
      else if (sub === 'colors') view = viewColors(b, st);
      else if (sub === 'watch') view = viewWatch(b, st);
      else if (sub === 'quiz') view = viewQuiz(b, st);
      else if (sub === 'activities') {
        if (!act) view = viewActivities(b, st);
        else if (act === 'parts') view = viewParts(b, st);
        else if (act === 'order') view = viewOrder(b, st);
        else if (act === 'odd') view = viewOdd(b, st);
      }
    }
    if (!view) view = viewLibrary();
    mount(view);
  }

  /* ---------- boot ---------- */
  applyLang(storedLang() || 'ar');
  if (!storedLang()) {
    try { history.replaceState(null, '', '#/language'); } catch (e) { location.hash = '#/language'; }
  } else if (!unlockedBooks().length && !/^#\/(unlock|settings|language)/.test(location.hash)) {
    try { history.replaceState(null, '', '#/unlock'); } catch (e) { location.hash = '#/unlock'; }
  }

  var booted = false;
  function boot() { if (booted) return; booted = true; render(); }

  try {
    fetch('media/video.json', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .catch(function () { return { available: false }; })
      .then(function (j) {
        window.VIDEO = j;
        // The video file may be dropped in later without rebuilding: probe for it.
        if (j && j.available) return j;
        return fetch('media/story.mp4', { method: 'HEAD', cache: 'no-store' })
          .then(function (r) {
            if (r.ok) window.VIDEO = { available: true, src: 'media/story.mp4' };
          })
          .catch(function () {});
      })
      .then(boot);
  } catch (e) { window.VIDEO = { available: false }; }
  setTimeout(boot, 900);

  window.addEventListener('hashchange', function () { booted = true; render(); });

  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
