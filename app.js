(function () {
'use strict';
var LEVELS = [
  { id: 'A1', d: 'First words and short sentences' },
  { id: 'A2', d: 'Everyday topics, simple texts' },
  { id: 'B1', d: 'Opinions, stories, real articles' },
  { id: 'B2', d: 'Fluent reading, debate, nuance' },
  { id: 'C1', d: 'Complex texts, precise style' },
  { id: 'C2', d: 'Near-native range' }
];
var READY = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
var KEY = 'drop24.v1';
var ALLQ = /[?&]all=1/.test(location.search);
function isAll() { return ALLQ || !!S.teacher; }
window.DROP = window.DROP || {};

function $(s, r) { return (r || document).querySelector(s); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
function plain(s) { return String(s).replace(/\*\*/g, ''); }
function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function shuffle(a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
function norm(s) { return String(s == null ? '' : s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?;:"“”]/g, '').replace(/\s+/g, ' ').trim(); }
function words(t) { return (String(t).trim().match(/\S+/g) || []).length; }
function toast(m) { var t = h('div', 'toast', esc(m)); document.body.appendChild(t); setTimeout(function () { t.remove(); }, 1900); }
function pad(n) { return (n < 10 ? '0' : '') + n; }

var RUD = {
  'Check': '\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c', 'Done': '\u0413\u043e\u0442\u043e\u0432\u043e', 'Nice.': '\u0425\u043e\u0440\u043e\u0448\u043e.',
  'Answers shown. Read them, then move on.': '\u041e\u0442\u0432\u0435\u0442\u044b \u043f\u043e\u043a\u0430\u0437\u0430\u043d\u044b. \u041f\u0440\u043e\u0447\u0438\u0442\u0430\u0439 \u0438 \u0438\u0434\u0438 \u0434\u0430\u043b\u044c\u0448\u0435.',
  'Answer everything first.': '\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u043e\u0442\u0432\u0435\u0442\u044c \u043d\u0430 \u0432\u0441\u0435 \u0432\u043e\u043f\u0440\u043e\u0441\u044b.',
  'Correct.': '\u0412\u0435\u0440\u043d\u043e.', 'Saved.': '\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043e.',
  'Not yet. Try again or see the answers.': '\u041f\u043e\u043a\u0430 \u043d\u0435\u0442. \u041f\u043e\u043f\u0440\u043e\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0438\u043b\u0438 \u043f\u043e\u0441\u043c\u043e\u0442\u0440\u0438 \u043e\u0442\u0432\u0435\u0442\u044b.',
  'Show answers': '\u041f\u043e\u043a\u0430\u0437\u0430\u0442\u044c \u043e\u0442\u0432\u0435\u0442\u044b', 'Try again': '\u0415\u0449\u0451 \u0440\u0430\u0437',
  'Not quite. Fix the red ones.': '\u041f\u043e\u0447\u0442\u0438. \u0418\u0441\u043f\u0440\u0430\u0432\u044c \u043a\u0440\u0430\u0441\u043d\u044b\u0435.',
  'Next door \u2192': '\u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0430\u044f \u0434\u0432\u0435\u0440\u044c \u2192', 'All doors': '\u0412\u0441\u0435 \u0434\u0432\u0435\u0440\u0438', '\u2190 All doors': '\u2190 \u0412\u0441\u0435 \u0434\u0432\u0435\u0440\u0438',
  'Get your certificate': '\u041f\u043e\u043b\u0443\u0447\u0438\u0442\u044c \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442',
  '\uff0b Save to My words': '\uff0b \u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0432 \u0441\u043b\u043e\u0432\u0430\u0440\u0438\u043a', 'Remove from My words': '\u0423\u0431\u0440\u0430\u0442\u044c \u0438\u0437 \u0441\u043b\u043e\u0432\u0430\u0440\u0438\u043a\u0430',
  'My words': '\u041c\u043e\u0438 \u0441\u043b\u043e\u0432\u0430', 'Close': '\u0417\u0430\u043a\u0440\u044b\u0442\u044c',
  'Tap a lime word: meaning, example, save it to My words.': '\u041d\u0430\u0436\u043c\u0438 \u043d\u0430 \u0437\u0435\u043b\u0451\u043d\u043e\u0435 \u0441\u043b\u043e\u0432\u043e: \u0437\u043d\u0430\u0447\u0435\u043d\u0438\u0435, \u043f\u0440\u0438\u043c\u0435\u0440, \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c.',
  'Practise anyway': '\u041f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u044c', 'Next \u2192': '\u0414\u0430\u043b\u044c\u0448\u0435 \u2192', 'What does it mean?': '\u0427\u0442\u043e \u044d\u0442\u043e \u0437\u043d\u0430\u0447\u0438\u0442?'
};
function isLow() { return S.level === 'A1' || S.level === 'A2'; }
function TR(s) { return isLow() && RUD[s] ? s + ' \u00b7 ' + RUD[s] : s; }
function showRu() { return S.ru == null ? isLow() : !!S.ru; }

var S = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
S.prog = S.prog || {};
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

var app = $('#app');
function setMarquee(level) {
  var t = 'Fashion English · Drop 24 · ' + (level || 'Pick your level') + ' · One door at a time · ';
  $('#mq').textContent = t + t + t + t;
}

function loadScript(src, cb) { var s = document.createElement('script'); s.src = src; s.onload = cb; s.onerror = cb; document.head.appendChild(s); }
function mergeVideo(id) {
  var V = window.VID && window.VID[id], D = window.DROP[id];
  if (!V || !D || D._vid) return; D._vid = true;
  Object.keys(V).forEach(function (n) { var d = D.doors[n - 1]; if (d) { d.hasVideo = true; [].splice.apply(d.tasks, [d.tasks.length - 1, 0].concat(V[n])); } });
}
function loadLevel(id, cb) {
  var low = 'data/' + id.toLowerCase();
  function vid() { if (window.VID && window.VID[id]) { mergeVideo(id); return cb(); } loadScript(low + '_video.js', function () { mergeVideo(id); cb(); }); }
  function voc() { if (window.VOC && window.VOC[id]) return vid(); loadScript(low + '_voc.js', vid); }
  function lvl() {
    if (window.DROP[id]) return voc();
    var s = document.createElement('script');
    s.src = low + '.js'; s.onload = voc;
    s.onerror = function () { toast('Could not load this level. Check your connection.'); };
    document.head.appendChild(s);
  }
  if (window.DLIB) return lvl();
  loadScript('data/lib.js', lvl);
}

/* ---------------- welcome ---------------- */
function welcome() {
  setMarquee();
  app.innerHTML = '';
  var hero = h('div', 'hero', '<h1>Drop<br><span>24</span></h1><p>A fashion English advent. 24 doors for your level. Each one opens when you finish the last.</p>');
  app.appendChild(h('div', 'tape')); app.appendChild(hero);
  var nameLab = h('label', 'lab', 'Your name'); nameLab.setAttribute('for', 'nm');
  var nm = h('input'); nm.type = 'text'; nm.id = 'nm'; nm.placeholder = 'Anna'; nm.maxLength = 30; nm.value = S.name || '';
  app.appendChild(nameLab); app.appendChild(nm);
  app.appendChild(h('span', 'lab', 'Your level'));
  var grid = h('div', 'lv'); var pick = S.level && READY.indexOf(S.level) > -1 ? S.level : null;
  LEVELS.forEach(function (L) {
    var ready = READY.indexOf(L.id) > -1;
    var b = h('button', 'lvb' + (ready ? '' : ' off') + (pick === L.id ? ' on' : ''), '<b>' + L.id + '</b><small>' + L.d + '</small>' + (ready ? '' : '<span class="soon">soon</span>'));
    b.onclick = function () {
      if (!ready) { toast(L.id + ' is coming soon'); return; }
      pick = L.id; [].forEach.call(grid.children, function (c) { c.classList.remove('on'); }); b.classList.add('on');
    };
    grid.appendChild(b);
  });
  app.appendChild(grid);
  var go = h('button', 'btn wide', 'Enter the drop →');
  go.onclick = function () {
    var v = nm.value.trim();
    if (!v) { nm.focus(); toast('Type your name first'); return; }
    if (!pick) { toast('Pick a level'); return; }
    S.name = v; S.level = pick; save();
    loadLevel(pick, hub);
  };
  app.appendChild(go);
  app.appendChild(h('p', 'foot', '<span class="chip">Progress is saved on this device</span>'));
  var tw = h('div', 'foot'); tw.style.marginTop = '14px';
  if (S.teacher) {
    var off = h('button', 'link', 'Teacher access is ON. Turn it off'); off.onclick = function () { delete S.teacher; save(); welcome(); }; tw.appendChild(off);
  } else {
    var tl = h('button', 'link', 'Teacher access'); tw.appendChild(tl);
    tl.onclick = function () {
      tw.innerHTML = ''; var ti = h('input'); ti.type = 'text'; ti.placeholder = 'Teacher code'; ti.autocomplete = 'off'; ti.style.maxWidth = '200px'; ti.style.textAlign = 'center';
      var tg = h('button', 'btn gh sm', 'Unlock'); tg.style.marginLeft = '8px';
      tg.onclick = function () { if (ti.value.trim().toLowerCase() === 'nest24') { S.teacher = 1; save(); welcome(); toast('All doors will be open'); } else toast('Wrong code'); };
      tw.appendChild(ti); tw.appendChild(tg); ti.focus();
    };
  }
  app.appendChild(tw);
}

/* ---------------- hub ---------------- */
function hub() {
  var L = S.level, D = window.DROP[L];
  setMarquee(L);
  var P = S.prog[L] = S.prog[L] || {};
  app.innerHTML = '';
  var top = h('div', 'top', '<span class="chip li">' + L + '</span><span class="chip" style="border:0;padding:0">' + esc(S.name) + (S.teacher ? ' · teacher' : '') + '</span>');
  app.appendChild(top);
  var doneN = 0, stars = 0; for (var k = 1; k <= 24; k++) if (P[k]) { doneN++; stars += P[k].stars; }
  app.appendChild(h('div', 'prog', '<div class="big">' + pad(doneN) + '<i> / 24</i></div><div class="chip">' + stars + ' ★ earned</div>'));
  app.appendChild(h('div', 'bar', '<i style="width:' + Math.round(doneN / 24 * 100) + '%"></i>'));
  if (VL().length) {
    var nW = Object.keys(VS()).length, nD = dueList().length;
    var vb = h('button', 'vlink', '<span><b>' + TR('My words') + '</b><small>' + (nW ? nD + ' to practise now' : 'Tap a lime word in any text to save it') + '</small></span><em>' + nW + '</em>');
    vb.onclick = mywords; app.appendChild(vb);
  }
  var g = h('div', 'grid');
  D.doors.forEach(function (d) {
    var n = d.n, isDone = !!P[n], open = isAll() || n === 1 || !!P[n - 1];
    var cls = isDone ? 'done' : (open ? 'now' : 'lock');
    var t = h('button', 'tile ' + cls);
    t.innerHTML = '<span class="n">' + pad(n) + '</span><span class="t">' + esc(d.tag) + '</span>' +
      (isDone ? '<span class="st">' + '★'.repeat(P[n].stars) + '</span>' : (open ? '<span class="st" style="font-size:16px">→</span>' : '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'));
    t.onclick = function () {
      if (!open) { t.classList.add('shake'); setTimeout(function () { t.classList.remove('shake'); }, 400); toast('Finish door ' + pad(n - 1) + ' first'); return; }
      door(n);
    };
    g.appendChild(t);
  });
  app.appendChild(g);
  if (doneN === 24) {
    var c = h('button', 'btn pk wide', 'Get your certificate'); c.onclick = certificate; app.appendChild(c);
  }
  var f = h('div', 'foot');
  var ch = h('button', 'link', 'Change name or level'); ch.onclick = welcome; f.appendChild(ch);
  f.appendChild(document.createElement('br'));
  var rs = h('button', 'link', 'Start this level over'); rs.onclick = function () { if (confirm('Delete your progress for ' + L + '?')) { delete S.prog[L]; save(); hub(); } };
  f.appendChild(rs); app.appendChild(f);
  window.scrollTo(0, 0);
}

function certificate() {
  var L = S.level, P = S.prog[L], stars = 0; for (var k in P) stars += P[k].stars;
  app.innerHTML = '';
  app.appendChild(h('div', 'tape'));
  app.appendChild(h('div', 'cert', '<div class="chip li">' + L + ' · Drop 24</div><div class="disp" style="margin-top:18px">Fashion<br>editor</div><div class="nm">' + esc(S.name) + '</div><p style="color:var(--mu);margin:0">24 doors opened · ' + stars + ' of 72 stars</p>'));
  app.appendChild(h('p', '', '<span style="color:var(--mu)">Take a screenshot and send it to your teacher.</span>'));
  var b = h('button', 'btn gh wide', '← Back to the doors'); b.onclick = hub; app.appendChild(b);
}

/* ---------------- door ---------------- */
function door(n) {
  var L = S.level, D = window.DROP[L], d = D.doors[n - 1];
  app.innerHTML = '';
  var back = h('button', 'link', TR('← All doors')); back.onclick = hub;
  app.appendChild(h('div', 'top')); $('.top', app).appendChild(back); $('.top', app).appendChild(h('span', 'chip li', L));
  var dh = h('div', 'dh', '<img src="img/d' + pad(n) + '.jpg" alt="" onerror="this.remove()" style="display:block;width:100%;max-width:420px;aspect-ratio:1/1;object-fit:cover;border-radius:14px;margin:0 auto 14px;border:2px solid #C8F31D">' + (d.emoji && false ? '<div style="font-size:54px;line-height:1;margin:6px 0 10px">' + d.emoji + '</div>' : '') + '<div class="no">DROP ' + pad(n) + ' / 24 · ' + esc(d.tag) + (d.hasVideo ? ' · VIDEO' : '') + '</div><h2>' + esc(d.title) + '</h2><p>' + esc(d.kicker) + '</p>' + (isLow() && d.ru ? '<p class="ru">' + esc(d.ru) + '</p>' : ''));
  app.appendChild(dh);
  var card = h('div', 'card');
  d.text.forEach(function (p) { card.appendChild(h('p', '', fmtV(p))); });
  function mark() { [].forEach.call(card.querySelectorAll('.vw'), function (b) { b.classList.toggle('saved', has(VL()[+b.dataset.i])); }); }
  card.onclick = function (ev) { var b = ev.target.closest && ev.target.closest('.vw'); if (b) sheet(VL()[+b.dataset.i], mark); };
  if (card.querySelector('.vw')) card.appendChild(h('div', 'cnt', TR('Tap a lime word: meaning, example, save it to My words.')));
  mark();
  if (d.src) card.appendChild(srcLink(d.src));
  app.appendChild(card);
  var ctx = { items: 0, ok: 0 };
  /* video teaser: the student sees right away that this door has a video */
  if (d.hasVideo) {
    var vt = d.tasks.filter(function (t) { return t.video; })[0], vn = d.tasks.indexOf(vt) + 1;
    var tz = h('div', 'card'); tz.style.borderColor = 'var(--pk)';
    tz.appendChild(h('div', 'cnt', 'VIDEO IN THIS DOOR \u00b7 listening tasks ' + vn + ' and ' + (vn + 1) + ' of ' + d.tasks.length));
    tz.appendChild(h('p', '', '<b style="color:var(--tx)">' + esc(vt.video.title) + '</b><br><span style="color:var(--mu);font-size:14px">' + esc(vt.video.ch) + ' \u00b7 ' + mmss(vt.video.start) + '\u2013' + mmss(vt.video.end) + '</span>'));
    var tl = h('a', 'src', '<small>Open the original</small><span>Watch on YouTube</span><em>Open \u2197</em>');
    tl.href = 'https://www.youtube.com/watch?v=' + vt.video.id + '&t=' + (vt.video.start || 0) + 's'; tl.target = '_blank'; tl.rel = 'noopener'; tz.appendChild(tl);
    app.appendChild(tz);
  }
  var list = h('div'); app.appendChild(list);
  var i = 0, doneN = 0;
  function add() {
    var t = d.tasks[i++];
    var el = taskCard(t, d, ctx, i, d.tasks.length, function () {
      doneN++;
      if (isAll()) { if (doneN >= d.tasks.length) finish(); } else setTimeout(next, 350);
    });
    list.appendChild(el); return el;
  }
  function next() {
    if (i >= d.tasks.length) return finish();
    var el = add();
    if (i > 1) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
  }
  function finish() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    var pct = ctx.items ? ctx.ok / ctx.items : 1, stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : 1;
    var P = S.prog[L]; if (!P[n] || P[n].stars < stars) P[n] = { stars: stars, score: Math.round(pct * 100) }; save();
    var fin = h('div', 'fin', '<div class="stars">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</div><h3>Door ' + pad(n) + ' done</h3><p>' + Math.round(pct * 100) + '% right on the first try.' + (n < 24 ? ' Door ' + pad(n + 1) + ' is open.' : ' That was the last door.') + (isLow() ? '<br><span style="font-size:14px">' + Math.round(pct * 100) + '% \u0441 \u043f\u0435\u0440\u0432\u043e\u0433\u043e \u0440\u0430\u0437\u0430. ' + (n < 24 ? '\u0414\u0432\u0435\u0440\u044c ' + pad(n + 1) + ' \u043e\u0442\u043a\u0440\u044b\u0442\u0430.' : '\u042d\u0442\u043e \u0431\u044b\u043b\u0430 \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u044f\u044f \u0434\u0432\u0435\u0440\u044c.') + '</span>' : '') + '</p>');
    var dw = doorWords(d, n);
    if (dw.length) {
      var ins = dw.filter(function (e) { return e.ins; })[0];
      var vbx = h('div', 'vbox');
      if (ins) {
        var ib = h('button', 'insw', '<small>Insider word</small><b>' + esc(ins.w) + '</b><span>' + esc(ins.def) + '</span>');
        ib.onclick = function () { sheet(ins, upd); }; vbx.appendChild(ib);
      }
      var sv = h('button', 'btn gh wide'); sv.style.marginTop = '12px';
      function upd() { var k = dw.filter(function (e) { return !has(e); }).length; sv.textContent = k ? '＋ Save ' + k + ' word' + (k > 1 ? 's' : '') + ' from this door' : 'All words saved ✓'; sv.disabled = !k; }
      sv.onclick = function () { var c = 0; dw.forEach(function (e) { if (addWord(e)) c++; }); toast(c + ' saved to My words'); upd(); };
      upd(); vbx.appendChild(sv); fin.appendChild(vbx);
    }
    var nx = h('button', 'btn wide', n < 24 ? TR('Next door →') : TR('Get your certificate'));
    nx.onclick = function () { if (n < 24) door(n + 1); else certificate(); };
    var bk = h('button', 'btn gh wide', TR('All doors')); bk.style.marginTop = '10px'; bk.onclick = hub;
    fin.appendChild(nx); fin.appendChild(bk); list.appendChild(fin);
    setTimeout(function () { fin.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 120);
  }
  if (isAll()) { while (i < d.tasks.length) add(); } else next();
  window.scrollTo(0, 0);
}

function srcLink(s) {
  var a = h('a', 'src', '<small>' + esc(s.type) + ' · the original</small><span>' + esc(s.name) + '</span><em>Open ↗</em>');
  a.href = s.url; a.target = '_blank'; a.rel = 'noopener';
  return a;
}

/* ---------------- vocabulary ---------------- */
var DAY = 86400000, STEP = [0, 1, 3, 7, 14];
function VL() { return (window.VOC && window.VOC[S.level]) || []; }
function vidx(w) { w = norm(w); var L = VL(); for (var i = 0; i < L.length; i++) if (norm(L[i].w) === w) return i; return -1; }
function fmtV(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, function (m, a) { var i = vidx(a); return i > -1 ? '<b class="vw" data-i="' + i + '">' + a + '</b>' : '<b>' + a + '</b>'; });
}
function VS() { S.voc = S.voc || {}; return (S.voc[S.level] = S.voc[S.level] || {}); }
function wk(e) { return e.w.toLowerCase(); }
function has(e) { return !!VS()[wk(e)]; }
function addWord(e) {
  var s = VS(), k = wk(e); if (s[k]) return false;
  s[k] = { box: 0, due: 0, added: Date.now() }; save();
  var n = Object.keys(s).length; if (n === 10 || n === 25 || n === 50 || n === 100) setTimeout(function () { toast(n + ' words saved. Word collector!'); }, 600);
  return true;
}
function delWord(e) { delete VS()[wk(e)]; save(); }
function doorWords(d, n) {
  var out = [], seen = {};
  (d.text.join(' ').match(/\*\*(.+?)\*\*/g) || []).forEach(function (s) { var i = vidx(s.replace(/\*/g, '')); if (i > -1 && !seen[i]) { seen[i] = 1; out.push(VL()[i]); } });
  VL().forEach(function (e, i) { if (e.ins && e.d === n && !seen[i]) { seen[i] = 1; out.push(e); } });
  return out;
}
function myList() { var s = VS(), L = VL(); return L.filter(function (e) { return s[wk(e)]; }); }
function dueList() { var s = VS(), now = Date.now(); return myList().filter(function (e) { return s[wk(e)].due <= now; }); }
function say(t) { if (!window.speechSynthesis) return; var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.85; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); }
function statusOf(e) { var b = VS()[wk(e)].box; return b >= 4 ? 'Mastered' : b === 0 ? 'New' : 'Learning'; }

function sheet(e, onChange) {
  var old = $('.sheet-bg'); if (old) old.remove();
  var bg = h('div', 'sheet-bg'), sh = h('div', 'sheet'); bg.appendChild(sh);
  bg.onclick = function (ev) { if (ev.target === bg) bg.remove(); };
  function draw() {
    sh.innerHTML = '';
    sh.appendChild(h('div', 'sh-top', '<span class="chip">' + esc(e.pos) + '</span>' + (e.ins ? '<span class="chip pk">insider word</span>' : '')));
    sh.appendChild(h('div', 'sh-w', esc(e.w)));
    sh.appendChild(h('p', 'sh-d', esc(e.def)));
    sh.appendChild(h('p', 'sh-x', '“' + esc(e.ex) + '”'));
    if (showRu()) sh.appendChild(h('p', 'sh-ru', esc(e.ru)));
    var row = h('div', 'sh-row');
    var r = h('button', 'btn gh sm', showRu() ? 'Hide RU' : 'RU'); r.onclick = function () { S.ru = !showRu(); save(); draw(); }; row.appendChild(r);
    sh.appendChild(row);
    var a = h('button', 'btn wide', has(e) ? TR('Remove from My words') : TR('＋ Save to My words'));
    if (has(e)) a.className = 'btn gh wide';
    a.onclick = function () { if (has(e)) delWord(e); else { addWord(e); toast('Saved'); } if (onChange) onChange(); draw(); };
    sh.appendChild(a);
    var c = h('button', 'link', TR('Close')); c.style.marginTop = '8px'; c.onclick = function () { bg.remove(); }; sh.appendChild(c);
  }
  draw(); document.body.appendChild(bg);
}

function mywords() {
  var L = myList(), s = VS(), cnt = { New: 0, Learning: 0, Mastered: 0 };
  L.forEach(function (e) { cnt[statusOf(e)]++; });
  app.innerHTML = '';
  var back = h('button', 'link', TR('← All doors')); back.onclick = hub;
  var top = h('div', 'top'); top.appendChild(back); top.appendChild(h('span', 'chip li', S.level)); app.appendChild(top);
  app.appendChild(h('div', 'dh', '<div class="no">MY WORDS</div><h2>' + L.length + ' word' + (L.length === 1 ? '' : 's') + '</h2><p>' + cnt.New + ' new · ' + cnt.Learning + ' learning · ' + cnt.Mastered + ' mastered</p>'));
  if (!L.length) {
    app.appendChild(h('div', 'card', '<p>Nothing here yet.</p><p style="color:var(--mu);font-size:15px">Open a door, read the text and tap a lime word. Save the ones you want to remember. At the end of every door you also get one insider word.</p>'));
    return;
  }
  var nd = dueList().length;
  var pb = h('button', 'btn wide', nd ? 'Practise · ' + nd + ' due' : TR('Practise anyway')); pb.style.marginTop = '8px'; pb.onclick = practice; app.appendChild(pb);
  var cb = h('button', 'btn gh wide', 'Copy my list'); cb.style.marginTop = '10px';
  cb.onclick = function () {
    var t = L.map(function (e) { return e.w + ' — ' + e.def; }).join('\n');
    try { navigator.clipboard.writeText(t).then(function () { toast('List copied'); }, function () { toast('Could not copy'); }); } catch (x) { toast('Could not copy'); }
  };
  app.appendChild(cb);
  var list = h('div', 'wl');
  L.forEach(function (e) {
    var st = statusOf(e), r = h('button', 'wr ' + st.toLowerCase(), '<span><b>' + esc(e.w) + '</b><small>' + esc(e.def) + '</small></span><em>' + st + '</em>');
    r.onclick = function () { sheet(e, mywords); };
    list.appendChild(r);
  });
  app.appendChild(list);
  window.scrollTo(0, 0);
}

function practice() {
  var L = myList(), s = VS(), now = Date.now();
  var due = L.filter(function (e) { return s[wk(e)].due <= now; });
  var pool = (due.length ? due : L).slice().sort(function (a, b) { return s[wk(a)].due - s[wk(b)].due; });
  var set = shuffle(pool.slice(0, 8)), i = 0, ok = 0, missed = [];
  var all = VL();
  function esc2(x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function step() {
    if (i >= set.length) return end();
    var e = set[i], st = s[wk(e)], kind = st.box <= 1 ? 'def' : st.box === 2 ? 'gap' : 'type';
    var re = new RegExp(esc2(e.w), 'i');
    if (kind === 'gap' && !re.test(e.ex)) kind = 'def';
    app.innerHTML = '';
    var q = h('button', 'link', '← Stop'); q.onclick = mywords;
    var tp = h('div', 'top'); tp.appendChild(q); tp.appendChild(h('span', 'chip', (i + 1) + ' / ' + set.length)); app.appendChild(tp);
    var card = h('div', 'card pq'); app.appendChild(card);
    var fb = h('div', 'pfb'); var done = false;
    function answer(good) {
      if (done) return; done = true;
      if (good) { ok++; st.box = Math.min(4, st.box + 1); st.due = Date.now() + STEP[st.box] * DAY; } else { missed.push(e); st.box = 0; st.due = Date.now(); }
      save();
      fb.innerHTML = '<p class="' + (good ? 'okt' : 'bad') + '">' + (good ? 'Correct.' : 'Not this time.') + '</p><p><b>' + esc(e.w) + '</b> — ' + esc(e.def) + '</p><p style="color:var(--mu)">“' + esc(e.ex) + '”</p>';
      var nx = h('button', 'btn wide', i + 1 >= set.length ? 'Finish' : TR('Next →')); nx.onclick = function () { i++; step(); }; fb.appendChild(nx);
    }
    function opts(texts, right, cls) {
      var wrap = h('div', ''); var bs = [];
      shuffle(texts).forEach(function (t) {
        var b = h('button', 'opt', esc(t)); bs.push(b);
        b.onclick = function () { if (done) return; var g = t === right; b.className = 'opt ' + (g ? 'ok' : 'no'); if (!g) bs.forEach(function (x) { if (x.textContent === right) x.className = 'opt ok'; }); answer(g); };
        wrap.appendChild(b);
      });
      return wrap;
    }
    var others = shuffle(all.filter(function (x) { return x.w !== e.w; }));
    if (kind === 'def') {
      card.appendChild(h('small', 'pl', TR('What does it mean?')));
      card.appendChild(h('div', 'pw', esc(e.w)));
      card.appendChild(h('p', 'sh-x', esc(e.pos)));
      var ds = [e.def]; others.forEach(function (x) { if (ds.length < 4 && ds.indexOf(x.def) < 0) ds.push(x.def); });
      card.appendChild(opts(ds, e.def));
    } else if (kind === 'gap') {
      card.appendChild(h('small', 'pl', 'Choose the missing word'));
      card.appendChild(h('p', 'pw sm', esc(e.ex.replace(re, '_____'))));
      var same = others.filter(function (x) { return x.pos === e.pos; }).concat(others.filter(function (x) { return x.pos !== e.pos; }));
      var ws = [e.w]; same.forEach(function (x) { if (ws.length < 4 && ws.indexOf(x.w) < 0) ws.push(x.w); });
      card.appendChild(opts(ws, e.w));
    } else {
      card.appendChild(h('small', 'pl', 'Type the word'));
      card.appendChild(h('p', 'pw sm', esc(e.def)));
      card.appendChild(h('p', 'sh-x', 'Starts with \u201c' + esc(e.w.charAt(0)) + '\u201d \u00b7 ' + e.w.length + ' characters'));
      var inp = h('input'); inp.type = 'text'; inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.spellcheck = false; inp.placeholder = 'Your answer'; card.appendChild(inp);
      var ck = h('button', 'btn wide', TR('Check')); card.appendChild(ck);
      function clean(x) { return norm(x).replace(/-/g, ' '); }
      ck.onclick = function () { if (done) return; if (!inp.value.trim()) { toast('Type your answer'); return; } var g = clean(inp.value) === clean(e.w); inp.disabled = true; ck.disabled = true; inp.style.borderColor = g ? 'var(--li)' : 'var(--bad)'; answer(g); };
      inp.onkeydown = function (ev) { if (ev.key === 'Enter') ck.onclick(); };
    }
    card.appendChild(fb);
    window.scrollTo(0, 0);
  }
  function end() {
    app.innerHTML = '';
    var pct = Math.round(ok / set.length * 100);
    var f = h('div', 'fin', '<div class="stars">' + ok + '/' + set.length + '</div><h3>Round done</h3><p>' + (missed.length ? 'These will come back soon: ' + esc(missed.map(function (x) { return x.w; }).join(', ')) + '.' : 'All right. These words move up a level.') + '</p>');
    var b1 = h('button', 'btn wide', TR('My words')); b1.onclick = mywords;
    var b2 = h('button', 'btn gh wide', 'Back to the doors'); b2.style.marginTop = '10px'; b2.onclick = hub;
    f.appendChild(b1); f.appendChild(b2); app.appendChild(f);
  }
  step();
}

function mmss(s) { s = s || 0; return Math.floor(s / 60) + ':' + pad(s % 60); }
function videoCard(v) {
  var w = h('div', 'vid'), fr = h('div', 'vid-frame');
  var f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + v.id + '?rel=0&modestbranding=1&playsinline=1&start=' + (v.start || 0) + (v.end ? '&end=' + v.end : '');
  f.title = v.title; f.loading = 'lazy'; f.allowFullscreen = true; f.setAttribute('allow', 'encrypted-media; picture-in-picture; fullscreen');
  fr.appendChild(f); w.appendChild(fr);
  w.appendChild(h('div', 'vid-note', 'Watch ' + mmss(v.start) + ' to ' + mmss(v.end) + '. You can watch twice. Turn on English subtitles only after the first time.'));
  var a = h('a', 'src', '<small>YouTube \u00b7 ' + esc(v.ch) + '</small><span>' + esc(v.title) + '</span><em>If the player does not load, open it on YouTube \u2197</em>');
  a.href = 'https://www.youtube.com/watch?v=' + v.id + '&t=' + (v.start || 0) + 's'; a.target = '_blank'; a.rel = 'noopener'; a.style.marginTop = '10px';
  w.appendChild(a); return w;
}

/* ---------------- tasks ---------------- */
function taskCard(t, d, ctx, idx, total, onDone) {
  var el = h('section', 'task');
  el.appendChild(h('div', 'task-h', '<span>' + esc(t.title) + '</span><em>' + idx + ' / ' + total + '</em>'));
  var body = h('div', 'task-b'), foot = h('div', 'task-f');
  if (t.ru && isLow()) body.appendChild(h('div', 'task-ru', esc(t.ru)));
  el.appendChild(body); el.appendChild(foot);
  var msg = h('div', 'msg'), btn = h('button', 'btn', TR('Check')); foot.appendChild(btn); foot.appendChild(msg);
  if (t.video) body.appendChild(videoCard(t.video));
  var T = TYPES[t.t](t, body, d, msg), attempts = 0, first = false, finished = false;
  if (t.hint) msg.textContent = t.hint;
  function finish(txt) {
    finished = true; el.classList.add('done'); btn.disabled = true; btn.textContent = TR('Done'); msg.className = 'msg ok'; msg.textContent = txt || TR('Nice.'); onDone();
  }
  btn.onclick = function () {
    if (finished) return;
    if (btn.dataset.show === '1') { T.show(); finish(TR('Answers shown. Read them, then move on.')); return; }
    var r = T.check();
    if (!r) { msg.className = 'msg bad'; msg.textContent = T.need || TR('Answer everything first.'); return; }
    attempts++;
    if (!first) { first = true; ctx.items += r.length; ctx.ok += r.filter(Boolean).length; }
    var all = r.every(Boolean);
    if (all) { finish(r.length ? TR('Correct.') : TR('Saved.')); return; }
    msg.className = 'msg bad';
    if (attempts >= 2) { msg.textContent = TR('Not yet. Try again or see the answers.'); btn.textContent = TR('Show answers'); btn.dataset.show = '1'; var re = h('button', 'link', TR('Try again')); re.onclick = function () { btn.dataset.show = '0'; btn.textContent = 'Check'; re.remove(); msg.textContent = ''; }; foot.appendChild(re); }
    else msg.textContent = TR('Not quite. Fix the red ones.');
  };
  return el;
}

var TYPES = {
  /* multiple choice: qs:[{q,o:[],a:index}] */
  mcq: function (t, body) {
    var sel = [], groups = [];
    t.qs.forEach(function (q, qi) {
      var w = h('div', 'q', '<p>' + fmt(q.q) + '</p>'), bs = [];
      q.o.forEach(function (o, oi) {
        var b = h('button', 'opt', fmt(o)); bs.push(b);
        b.onclick = function () { sel[qi] = oi; bs.forEach(function (x) { x.className = 'opt'; }); b.className = 'opt sel'; };
        w.appendChild(b);
      });
      groups.push(bs); body.appendChild(w);
    });
    return {
      check: function () {
        if (sel.filter(function (x) { return x != null; }).length < t.qs.length) return null;
        return t.qs.map(function (q, qi) {
          var ok = sel[qi] === q.a;
          groups[qi].forEach(function (b, oi) { b.className = 'opt' + (oi === sel[qi] ? (ok ? ' ok' : ' no') : ''); });
          return ok;
        });
      },
      show: function () { t.qs.forEach(function (q, qi) { groups[qi].forEach(function (b, oi) { b.className = 'opt' + (oi === q.a ? ' ok' : ''); }); }); }
    };
  },
  /* true / false / not given: qs:[{q,a:'T'|'F'|'NG'}] */
  tf: function (t, body) {
    var sel = [], groups = [], L = { T: 'True', F: 'False', NG: 'Not given' };
    t.qs.forEach(function (q, qi) {
      var w = h('div', 'q', '<p>' + fmt(q.q) + '</p>'), r = h('div', 'tfrow'), bs = [];
      ['T', 'F', 'NG'].forEach(function (k) {
        var b = h('button', 'opt', L[k]); b.dataset.k = k; bs.push(b);
        b.onclick = function () { sel[qi] = k; bs.forEach(function (x) { x.className = 'opt'; }); b.className = 'opt sel'; };
        r.appendChild(b);
      });
      w.appendChild(r); groups.push(bs); body.appendChild(w);
    });
    return {
      check: function () {
        if (sel.filter(Boolean).length < t.qs.length) return null;
        return t.qs.map(function (q, qi) {
          var ok = sel[qi] === q.a;
          groups[qi].forEach(function (b) { b.className = 'opt' + (b.dataset.k === sel[qi] ? (ok ? ' ok' : ' no') : ''); });
          return ok;
        });
      },
      show: function () { t.qs.forEach(function (q, qi) { groups[qi].forEach(function (b) { b.className = 'opt' + (b.dataset.k === q.a ? ' ok' : ''); }); }); }
    };
  },
  /* gap fill with a word bank: lines:[ 'text ___ text' ], a:[words in order], bank:[...] */
  gap: function (t, body) {
    var sels = [], ai = 0, bank = shuffle(t.bank);
    body.appendChild(h('div', 'words', bank.map(function (w) { return '<span class="w" style="cursor:default">' + esc(w) + '</span>'; }).join('')));
    t.lines.forEach(function (ln) {
      var p = h('p', 'line'), parts = ln.split('___');
      parts.forEach(function (seg, i) {
        p.appendChild(document.createTextNode(seg));
        if (i < parts.length - 1) {
          var s = h('select', 'gp'); s.appendChild(h('option', '', '…')); s.firstChild.value = '';
          bank.slice().sort().forEach(function (w) { var o = h('option', '', esc(w)); o.value = w; s.appendChild(o); });
          sels.push(s); p.appendChild(s);
        }
      });
      body.appendChild(p);
    });
    return {
      check: function () {
        if (sels.some(function (s) { return !s.value; })) return null;
        return sels.map(function (s, i) { var ok = norm(s.value) === norm(t.a[i]); s.className = 'gp ' + (ok ? 'ok' : 'no'); return ok; });
      },
      show: function () { sels.forEach(function (s, i) { s.value = t.a[i]; s.className = 'gp ok'; }); }
    };
  },
  /* match: pairs:[[left,right]] */
  match: function (t, body) {
    var rights = shuffle(t.pairs.map(function (p) { return p[1]; })), sels = [];
    var g = h('div', 'mt');
    t.pairs.forEach(function (p) {
      var w = h('div', '', '<div style="margin:6px 0 4px">' + fmt(p[0]) + '</div>');
      var s = h('select'); s.appendChild(h('option', '', '…')); s.firstChild.value = '';
      rights.forEach(function (r) { var o = h('option', '', esc(r)); o.value = r; s.appendChild(o); });
      sels.push(s); w.appendChild(s); g.appendChild(w);
    });
    body.appendChild(g);
    return {
      check: function () {
        if (sels.some(function (s) { return !s.value; })) return null;
        return sels.map(function (s, i) { var ok = s.value === t.pairs[i][1]; s.style.borderColor = ok ? '#C8F31D' : '#FF5D5D'; return ok; });
      },
      show: function () { sels.forEach(function (s, i) { s.value = t.pairs[i][1]; s.style.borderColor = '#C8F31D'; }); }
    };
  },
  /* order the words: qs:['Full correct sentence.'] */
  order: function (t, body) {
    var boxes = [];
    t.qs.forEach(function (full) {
      var toks = full.split(' '), pool = h('div', 'words'), ans = h('div', 'ans'), picked = [];
      var chips = shuffle(toks.map(function (w, i) { return { w: w, i: i }; }));
      function draw() {
        pool.innerHTML = ''; ans.innerHTML = '';
        chips.forEach(function (c) {
          if (picked.indexOf(c) > -1) return;
          var b = h('button', 'w', esc(c.w)); b.onclick = function () { picked.push(c); ans.className = 'ans'; draw(); }; pool.appendChild(b);
        });
        picked.forEach(function (c) { var b = h('button', 'w', esc(c.w)); b.onclick = function () { picked.splice(picked.indexOf(c), 1); ans.className = 'ans'; draw(); }; ans.appendChild(b); });
        if (!picked.length) ans.innerHTML = '<span style="color:#666;font-size:14px">Tap the words in order</span>';
      }
      draw();
      var w = h('div', 'q'); w.appendChild(ans); w.appendChild(pool); body.appendChild(w);
      boxes.push({ ans: ans, picked: picked, full: full, chips: chips, draw: draw });
    });
    return {
      check: function () {
        if (boxes.some(function (b) { return b.picked.length < b.chips.length; })) return null;
        return boxes.map(function (b) { var s = b.picked.map(function (c) { return c.w; }).join(' '); var ok = norm(s) === norm(b.full); b.ans.className = 'ans ' + (ok ? 'ok' : 'no'); return ok; });
      },
      show: function () { boxes.forEach(function (b) { b.picked.length = 0; b.full.split(' ').forEach(function (w, i) { var c = b.chips.filter(function (c) { return c.w === w && b.picked.indexOf(c) < 0; })[0]; b.picked.push(c); }); b.draw(); b.ans.className = 'ans ok'; }); }
    };
  },
  /* short typed answers: qs:[{q,a:['x','y']}] */
  type: function (t, body) {
    var ins = [];
    t.qs.forEach(function (q) {
      var w = h('div', 'q', '<p>' + fmt(q.q) + '</p>'), i = h('input'); i.type = 'text'; i.autocomplete = 'off'; i.autocapitalize = 'off'; i.spellcheck = false;
      ins.push(i); w.appendChild(i); body.appendChild(w);
    });
    return {
      check: function () {
        if (ins.some(function (i) { return !i.value.trim(); })) return null;
        return ins.map(function (i, k) { var ok = t.qs[k].a.some(function (a) { return norm(a) === norm(i.value); }); i.style.borderColor = ok ? '#C8F31D' : '#FF5D5D'; return ok; });
      },
      show: function () { ins.forEach(function (i, k) { i.value = t.qs[k].a[0]; i.style.borderColor = '#C8F31D'; }); }
    };
  },
  /* writing / quest: prompt, min words, optional checklist, model answer */
  write: function (t, body, d, msg) {
    if (t.prompt) body.appendChild(h('p', '', fmt(t.prompt)));
    if (t.t === 'quest' || t.quest) { if (d.src) body.appendChild(srcLink(d.src)); if (d.src2) body.appendChild(srcLink(d.src2)); }
    var ta = h('textarea'); ta.placeholder = t.ph || 'Write here…'; body.appendChild(ta);
    var cnt = h('div', 'cnt', '0 / ' + t.min + ' words'); body.appendChild(cnt);
    ta.oninput = function () { var n = words(ta.value); cnt.textContent = n + ' / ' + t.min + ' words'; };
    var cls = [];
    if (t.check) { var box = h('div', ''); box.style.marginTop = '14px'; box.appendChild(h('div', 'cnt', 'Check your own text:')); t.check.forEach(function (c) { var l = h('label', 'cl'); var i = h('input'); i.type = 'checkbox'; cls.push(i); l.appendChild(i); l.appendChild(h('span', '', fmt(c))); box.appendChild(l); }); body.appendChild(box); }
    var T = {
      need: '',
      check: function () {
        if (words(ta.value) < t.min) { T.need = 'Write at least ' + t.min + ' words.'; return null; }
        if (cls.some(function (c) { return !c.checked; })) { T.need = 'Tick every box when your text does that.'; return null; }
        if (t.model && !body.querySelector('.mdl')) body.appendChild(h('div', 'mdl', '<small>A model answer</small>' + esc(t.model)));
        return [];
      },
      show: function () { }
    };
    return T;
  }
};
TYPES.quest = TYPES.write;

/* start */
if (S.name && S.level && READY.indexOf(S.level) > -1) loadLevel(S.level, hub); else welcome();
})();
