// ============================================================
// English 50 — SPA logic
// Two tracks (jr / sr), hash router, en-US/en-GB TTS,
// per-word karaoke, click-to-define popover, deep search.
// ============================================================

(() => {
  'use strict';

  const LESSONS = window.__LESSONS || [];
  const META = window.__META || { name: 'English 50', tracks: ['jr','sr'], totalLessonsPerTrack: 50 };

  const LS = {
    track:    'en50.track.v1',           // 'jr' | 'sr'
    progress: 'en50.progress.v1',        // { jr: { completed: number[], current: number }, sr: {...} }
    display:  'en50.display.v1',         // { phonics: bool, ipa: bool, cn: bool }
    speed:    'en50.speed.v1',           // string
    loop:     'en50.loop.v1',            // '1','2','3','5','inf'
  };

  // ---------- Track ----------
  function getTrack() {
    try { return localStorage.getItem(LS.track) || ''; } catch { return ''; }
  }
  function setTrack(t) {
    try { localStorage.setItem(LS.track, t); } catch {}
    document.body.classList.remove('track-jr', 'track-sr');
    if (t) document.body.classList.add('track-' + t);
  }
  function currentLessons() {
    const t = getTrack();
    return t ? LESSONS.filter(l => l.track === t) : [];
  }

  // ---------- Progress (per-track) ----------
  function getProgress() {
    try {
      const raw = localStorage.getItem(LS.progress);
      const v = raw ? JSON.parse(raw) : {};
      return {
        jr: { completed: v.jr?.completed || [], current: v.jr?.current || 1 },
        sr: { completed: v.sr?.completed || [], current: v.sr?.current || 1 },
      };
    } catch {
      return { jr: { completed: [], current: 1 }, sr: { completed: [], current: 1 } };
    }
  }
  function setProgress(p) {
    try { localStorage.setItem(LS.progress, JSON.stringify(p)); } catch {}
  }
  function trackProgress(t) {
    return getProgress()[t] || { completed: [], current: 1 };
  }
  function markCompleted(id) {
    const t = getTrack();
    if (!t) return;
    const all = getProgress();
    const p = all[t];
    if (!p.completed.includes(id)) p.completed.push(id);
    p.current = Math.max(p.current, id + 1);
    setProgress(all);
  }

  // ---------- Display prefs ----------
  function getDisplayPrefs() {
    const defaults = (getTrack() === 'sr')
      ? { phonics: false, ipa: true, cn: true }
      : { phonics: true,  ipa: false, cn: true };
    try {
      const raw = localStorage.getItem(LS.display);
      if (!raw) return defaults;
      return Object.assign({}, defaults, JSON.parse(raw));
    } catch { return defaults; }
  }
  function setDisplayPrefs(p) {
    try { localStorage.setItem(LS.display, JSON.stringify(p)); } catch {}
    applyDisplayPrefs(p);
  }
  function applyDisplayPrefs(p) {
    document.body.classList.toggle('hide-phonics', !p.phonics);
    document.body.classList.toggle('hide-ipa', !p.ipa);
    document.body.classList.toggle('hide-cn', !p.cn);
  }

  // ---------- Helpers ----------
  function pad2(n) { return String(n).padStart(2, '0'); }
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function lessonById(id, track) {
    return LESSONS.find(l => l.id === id && l.track === (track || getTrack()));
  }

  // ---------- annotateEn: split sentence into word spans ----------
  // Splits an English sentence into per-token spans (.kchar) carrying
  // [pStart, pStart+pLen) into the spoken text. Words map 1:1 to vocab
  // lookup keys (lowercased text without trailing punctuation).
  function annotateEn(sentence) {
    if (!sentence) return '';
    let pIdx = 0;
    const out = [];
    // Walk char by char, accumulate word-runs vs whitespace/punctuation.
    let i = 0;
    const n = sentence.length;
    while (i < n) {
      const ch = sentence[i];
      if (/[A-Za-z0-9'’]/.test(ch)) {
        // Word run
        let j = i;
        while (j < n && /[A-Za-z0-9'’‐-—\-]/.test(sentence[j])) j++;
        const word = sentence.slice(i, j);
        out.push('<span class="kchar word" data-ps="' + pIdx + '" data-pl="' + (j - i) + '" data-word="' + escapeHtml(stripWordEdges(word).toLowerCase()) + '">' + escapeHtml(word) + '</span>');
        pIdx += (j - i);
        // Look ahead for trailing punctuation that should travel with the word visually but as separate chars.
        i = j;
      } else if (ch === ' ' || ch === '\t') {
        out.push(' ');
        pIdx += 1;
        i += 1;
      } else {
        // Punctuation / other
        out.push('<span class="kchar punct" data-ps="' + pIdx + '" data-pl="1">' + escapeHtml(ch) + '</span>');
        pIdx += 1;
        i += 1;
      }
    }
    return out.join('');
  }
  function stripWordEdges(word) {
    return word.replace(/^[\s'"‘’“”(]+|[\s'"‘’“”),.;:!?]+$/g, '');
  }

  // ---------- Vocab index (lookup by text) ----------
  let _vocabIndex = null;
  function buildVocabIndex() {
    if (_vocabIndex) return _vocabIndex;
    const map = new Map();
    for (const l of LESSONS) {
      (l.vocabulary || []).forEach((v, vi) => {
        const key = (v.text || '').toLowerCase();
        if (!key) return;
        if (!map.has(key)) map.set(key, []);
        map.get(key).push({
          lessonId: l.id,
          track: l.track,
          lessonTitle: l.title.en,
          phonics: v.phonics, ipa: v.ipa, syllables: v.syllables,
          pos: v.pos, meaning: v.meaning, cefr: v.cefr, example: v.example,
          vi,
        });
      });
    }
    _vocabIndex = map;
    return map;
  }
  function lookupVocab(text) { return buildVocabIndex().get((text || '').toLowerCase()) || []; }

  // ---------- Search index ----------
  let _searchIndex = null;
  function buildSearchIndex() {
    if (_searchIndex) return _searchIndex;
    const idx = [];
    for (const l of LESSONS) {
      idx.push({
        kind: 'lesson', track: l.track, lessonId: l.id,
        title: l.title.en,
        jp: l.title.en,
        label: l.track.toUpperCase() + ' · L' + l.id + ' · ' + l.title.cn,
        hay: (l.title.en + ' ' + l.title.cn + ' ' + (l.title.slug || '')).toLowerCase(),
      });
      (l.vocabulary || []).forEach((v, vi) => {
        idx.push({
          kind: 'vocab', track: l.track, lessonId: l.id,
          title: l.title.en, jp: v.text,
          label: (v.ipa ? v.ipa + ' · ' : '') + v.meaning,
          hay: (v.text + ' ' + (v.ipa || '') + ' ' + v.meaning + ' ' + (v.pos || '')).toLowerCase(),
          anchor: 'vocab-' + vi,
        });
      });
      (l.grammar || []).forEach((g, gi) => {
        idx.push({
          kind: 'grammar', track: l.track, lessonId: l.id,
          title: l.title.en, jp: g.pattern,
          label: g.name + ' — ' + (g.explain || '').slice(0, 80),
          hay: (g.pattern + ' ' + g.name + ' ' + (g.explain || '')).toLowerCase(),
          anchor: 'grammar-' + gi,
        });
      });
      (l.articles || []).forEach((article, ai) => {
        (article.sentences || []).forEach((s, si) => {
          idx.push({
            kind: 'sentence', track: l.track, lessonId: l.id,
            title: l.title.en, jp: s.en,
            label: s.cn,
            hay: (s.en + ' ' + s.cn).toLowerCase(),
            anchor: 'sent-' + (article.kind === 'main' ? 'main' : 'sub') + '-' + ai + '-' + si,
          });
        });
      });
    }
    _searchIndex = idx;
    return idx;
  }
  function rankSearch(q, trackFilter) {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    const idx = buildSearchIndex();
    const out = [];
    const prio = { lesson: 30, vocab: 20, grammar: 18, sentence: 10 };
    for (const e of idx) {
      if (trackFilter && e.track !== trackFilter) continue;
      const i = e.hay.indexOf(t);
      if (i < 0) continue;
      let score = 1;
      if (i === 0) score = 3; else if (e.hay[i-1] === ' ') score = 2;
      out.push({ e, score: score * 10 + (prio[e.kind] || 0) });
    }
    out.sort((a, b) => b.score - a.score);
    return out.map(x => x.e);
  }
  function highlightMatch(s, q) {
    const qq = q.trim();
    if (!qq) return escapeHtml(s);
    const lc = String(s).toLowerCase();
    const i = lc.indexOf(qq.toLowerCase());
    if (i < 0) return escapeHtml(s);
    return escapeHtml(s.slice(0, i)) + '<mark>' + escapeHtml(s.slice(i, i + qq.length)) + '</mark>' + escapeHtml(s.slice(i + qq.length));
  }

  // ---------- TTS ----------
  const TTS = (() => {
    let voice = null;
    let isPlaying = false;
    let currentItem = null;
    let nowReadingEl = null;
    let allItems = [];
    let totalRepeats = 0;
    let queue = [];
    const synth = window.speechSynthesis;

    function pickVoice() {
      if (!synth) return;
      const voices = synth.getVoices();
      const t = getTrack();
      const lang = t === 'sr' ? /^en-(GB|US)/ : /^en-(US|GB)/;
      // Prefer high-quality natural voices first
      const prefer = voices.find(v => lang.test(v.lang) && /Samantha|Karen|Daniel|Serena|Allison|Joanna|Google US English|Google UK/i.test(v.name));
      voice = prefer || voices.find(v => lang.test(v.lang)) || voices.find(v => v.lang.startsWith('en')) || null;
      const pill = document.getElementById('tts-status');
      if (pill) {
        if (voice) {
          pill.textContent = 'voice · ' + voice.name.split(' ')[0];
          pill.classList.remove('unavailable');
        } else {
          pill.textContent = 'voice · n/a';
          pill.classList.add('unavailable');
        }
      }
    }
    if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }

    function getRate() { try { return parseFloat(localStorage.getItem(LS.speed)) || (getTrack() === 'jr' ? 0.85 : 0.9); } catch { return 0.85; } }
    function setRate(r) { try { localStorage.setItem(LS.speed, String(r)); } catch {} }
    function getLoopCount() { try { const v = localStorage.getItem(LS.loop) || '1'; if (v === 'inf') return Infinity; const n = parseInt(v, 10); return n > 0 ? n : 1; } catch { return 1; } }
    function setLoopCount(v) { try { localStorage.setItem(LS.loop, String(v)); } catch {} }

    function clearKaraoke(item) {
      if (!item) return;
      (item.spans || []).forEach(s => s.el.classList.remove('kc-active', 'kc-past'));
    }
    function applyKaraoke(item, charIndex) {
      if (!item || !item.spans) return;
      for (const s of item.spans) {
        s.el.classList.toggle('kc-past', s.ps + s.pl <= charIndex);
        s.el.classList.toggle('kc-active', s.ps <= charIndex && charIndex < s.ps + s.pl);
      }
    }
    function buildSpansFor(item) {
      if (item.spans) return;
      const els = item.el.querySelectorAll('.kchar');
      const spans = [];
      els.forEach(el => {
        const ps = parseInt(el.dataset.ps, 10);
        const pl = parseInt(el.dataset.pl, 10);
        if (Number.isFinite(ps) && Number.isFinite(pl)) spans.push({ el, ps, pl });
      });
      item.spans = spans;
    }

    function speak(item, onEnd) {
      if (!synth) { onEnd && onEnd(); return; }
      buildSpansFor(item);
      clearKaraoke(item);
      const text = item.text || '';
      const u = new SpeechSynthesisUtterance(text);
      u.lang = voice && voice.lang ? voice.lang : (getTrack() === 'sr' ? 'en-GB' : 'en-US');
      if (voice) u.voice = voice;
      u.rate = getRate(); u.pitch = 1.0;
      u.onboundary = (ev) => {
        const idx = typeof ev.charIndex === 'number' ? ev.charIndex : 0;
        if (idx >= 0) applyKaraoke(item, idx);
      };
      u.onend = () => { applyKaraoke(item, text.length + 1); onEnd && onEnd(); };
      u.onerror = () => onEnd && onEnd();
      synth.speak(u);
    }

    function playOne(item, onComplete) {
      if (!synth) return;
      synth.cancel();
      clearAllPlaying();
      currentItem = item;
      if (item.el) { item.el.classList.add('playing'); scrollIntoUpperThird(item.el); }
      if (nowReadingEl) nowReadingEl.textContent = item.text;
      speak(item, () => {
        if (item.el) item.el.classList.remove('playing');
        clearKaraoke(item);
        currentItem = null;
        onComplete && onComplete();
      });
    }
    function clearAllPlaying() {
      document.querySelectorAll('.sentence.playing, .dialogue-line.playing').forEach(el => el.classList.remove('playing'));
    }

    let lastUserScroll = 0;
    let scrollerInstalled = false;
    function installScrollGuard() {
      if (scrollerInstalled) return;
      scrollerInstalled = true;
      const stamp = () => { lastUserScroll = performance.now(); };
      window.addEventListener('wheel', stamp, { passive: true });
      window.addEventListener('touchmove', stamp, { passive: true });
      window.addEventListener('keydown', (e) => {
        if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)) stamp();
      });
    }
    function scrollIntoUpperThird(el) {
      installScrollGuard();
      if (performance.now() - lastUserScroll < 2500) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top >= vh * 0.20 && rect.bottom <= vh - 110) return;
      const delta = rect.top - vh * 0.30;
      if (Math.abs(delta) < 24) return;
      window.scrollBy({ top: delta, behavior: 'smooth' });
    }

    function attachReadout(el) { nowReadingEl = el; }
    function setAllItems(items) { allItems = items.slice(); }

    function stop(reason) {
      if (synth) synth.cancel();
      if (currentItem) { if (currentItem.el) currentItem.el.classList.remove('playing'); clearKaraoke(currentItem); }
      currentItem = null;
      queue = []; isPlaying = false;
      totalRepeats = 0;
      if (nowReadingEl && reason) nowReadingEl.textContent = reason;
      updatePlayBtn();
    }

    function playSingle(item) {
      if (!synth) return;
      const c = getLoopCount();
      totalRepeats = c === Infinity ? Infinity : Math.max(1, c);
      isPlaying = true; updatePlayBtn();
      const next = () => {
        if (totalRepeats === 0) { isPlaying = false; updatePlayBtn(); if (nowReadingEl) nowReadingEl.textContent = 'done'; return; }
        if (totalRepeats !== Infinity) totalRepeats -= 1;
        playOne(item, next);
      };
      next();
    }
    function playAll() {
      if (!synth || allItems.length === 0) return;
      if (isPlaying) { stop('paused'); return; }
      const c = getLoopCount();
      totalRepeats = c === Infinity ? Infinity : Math.max(1, c);
      isPlaying = true; updatePlayBtn();
      runPass();
    }
    function runPass() {
      if (totalRepeats !== Infinity) totalRepeats -= 1;
      queue = allItems.slice();
      stepQueue();
    }
    function stepQueue() {
      const next = queue.shift();
      if (!next) {
        if (totalRepeats > 0 || totalRepeats === Infinity) { runPass(); }
        else { stop('done'); }
        return;
      }
      playOne(next, stepQueue);
    }
    function updatePlayBtn() {
      const btn = document.getElementById('audio-play');
      if (!btn) return;
      btn.innerHTML = isPlaying
        ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    }
    function reset() { stop(); nowReadingEl = null; allItems = []; }
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

    return { attachReadout, setAllItems, playSingle, playAll, reset, stop, getRate, setRate, getLoopCount, setLoopCount, isAvailable: () => !!synth };
  })();

  // ---------- Top nav ----------
  function renderTopNav() {
    const t = getTrack();
    if (!t) {
      document.getElementById('topnav').innerHTML = `
        <div class="topnav-inner">
          <a class="brand" href="#/profile"><span class="seal">EN</span><span class="brand-text">English Fifty<small>TWO TRACKS · ONE PRODUCT</small></span></a>
          <span class="tts-pill">choose a learner →</span>
        </div>`;
      return;
    }
    const links = [
      { href: '#/',          label: 'Home',     match: /^#\/$/ },
      { href: '#/course',    label: 'Map',      match: /^#\/course/ },
      { href: '#/grid',      label: 'Lessons',  match: /^#\/grid/ },
      { href: '#/reference', label: 'Index',    match: /^#\/reference/ },
      { href: '#/search',    label: 'Search',   match: /^#\/search/ },
    ];
    const hash = location.hash || '#/';
    const trackLabel = t === 'jr' ? 'Junior' : 'Senior';
    document.getElementById('topnav').innerHTML = `
      <div class="topnav-inner">
        <a class="brand" href="#/"><span class="seal">EN</span><span class="brand-text">English Fifty<small>${trackLabel.toUpperCase()} TRACK</small></span></a>
        <nav class="nav-links">
          ${links.map(l => `<a href="${l.href}" class="${l.match.test(hash) ? 'active' : ''}">${l.label}</a>`).join('')}
        </nav>
        <div class="nav-end">
          <a class="track-switch" href="#/profile" title="switch learner">${trackLabel} ⇄</a>
          <span id="tts-status" class="tts-pill">voice · loading…</span>
        </div>
      </div>`;
  }

  // ---------- Footer ----------
  function renderFooter() {
    const total = LESSONS.length;
    const totalVocab = LESSONS.reduce((s, l) => s + (l.vocabulary || []).length, 0);
    const totalGrammar = LESSONS.reduce((s, l) => s + (l.grammar || []).length, 0);
    document.getElementById('site-footer').innerHTML = `
      <div class="site-footer-inner">
        <div class="ghost-mark">EN</div>
        <div class="footer-stats">
          <div><div class="tag">Lessons</div><div class="num">${total}</div><div class="meta">50 jr · 50 sr</div></div>
          <div><div class="tag">Vocabulary</div><div class="num">${(totalVocab/1000).toFixed(1)}<small>k</small></div><div class="meta">phonics + IPA + 中文</div></div>
          <div><div class="tag">Grammar points</div><div class="num">${totalGrammar}</div><div class="meta">A1 → B2</div></div>
          <div><div class="tag">Audio</div><div class="num">∞</div><div class="meta">browser TTS · 3 speeds</div></div>
        </div>
        <div class="footer-grid">
          <div class="footer-credo">
            <span class="kicker kicker--accent">— Manifest</span>
            <h2>Two sisters,<br>one quiet path<br>to fluency.</h2>
            <p>Built as a private, ad-free place for two sisters to learn English at their own paces — phonics for the younger, reflective B2 reading for the elder. Open, press play. The words will catch up.</p>
          </div>
          <div class="footer-col">
            <h4>Course</h4>
            <ul>
              <li><a href="#/profile">Switch learner</a></li>
              <li><a href="#/course">Course map</a></li>
              <li><a href="#/grid">All lessons</a></li>
              <li><a href="#/reference">Vocab &amp; grammar</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>About</h4>
            <ul>
              <li><a href="#/">Method</a></li>
              <li><a href="https://github.com/" target="_blank" rel="noopener">Source ↗</a></li>
              <li><a href="#/">License · MIT</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-base">
          <div class="left"><div class="seal">EN</div><span>ENGLISH FIFTY · v1.0</span></div>
          <div class="right"><span>For two sisters.</span><span>${new Date().getFullYear()}</span></div>
        </div>
      </div>`;
  }

  // ---------- Route: Profile (track picker) ----------
  function viewProfile() {
    const t = getTrack();
    return `
    <section class="profile-route">
      <header class="profile-head">
        <div class="kicker">— Choose your learner</div>
        <h1>Who's reading today?</h1>
        <p>Pick a track. You can switch any time from the top-right.</p>
      </header>
      <div class="profile-grid">
        <a class="profile-card profile-jr ${t === 'jr' ? 'current' : ''}" data-pick="jr" href="#/">
          <div class="profile-tag">JUNIOR</div>
          <div class="profile-name">妹妹</div>
          <div class="profile-meta">9 yo · pre-A1 → A2+</div>
          <p>Phonics-driven · short stories · everyday life · big friendly type · playful amber accent.</p>
          <div class="profile-stats">50 lessons · ~700 words · ~150 grammar moments</div>
        </a>
        <a class="profile-card profile-sr ${t === 'sr' ? 'current' : ''}" data-pick="sr" href="#/">
          <div class="profile-tag">SENIOR</div>
          <div class="profile-name">姐姐</div>
          <div class="profile-meta">高一 · B1 → B2</div>
          <p>Reflective essays · debate-style dialogue · IPA + word families · indigo accent.</p>
          <div class="profile-stats">50 lessons · ~1.5k words · ~250 grammar moments</div>
        </a>
      </div>
    </section>`;
  }
  function bindProfile() {
    document.querySelectorAll('.profile-card[data-pick]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const t = el.dataset.pick;
        setTrack(t);
        location.hash = '#/';
      });
    });
  }

  // ---------- Route: Home ----------
  function viewHome() {
    const t = getTrack();
    if (!t) { location.hash = '#/profile'; return ''; }
    const lessons = currentLessons();
    const p = trackProgress(t);
    const completed = p.completed.length;
    const next = lessonById(p.current, t) || lessons[0];
    const pct = lessons.length ? Math.round(completed / lessons.length * 100) : 0;
    const trackName = t === 'jr' ? 'Junior · 妹妹' : 'Senior · 姐姐';

    return `
    <section class="home">
      <div class="hero">
        <div class="hero-text">
          <div class="hero-kicker">${trackName} · ${lessons.length} lessons</div>
          <h1 class="hero-title">
            Read a little,<br>every <span class="accent">day</span>.
            <span class="small">${t === 'jr' ? 'Phonics, stories, and silly small things.' : 'Reflective essays, dialogue, and the words that sit behind ideas.'}</span>
          </h1>
          <p class="hero-lede">
            ${t === 'jr'
              ? '50 课的英语小书。每一课就五六句话,带着拼音和翻译。点字会念,点字会查。慢慢学,慢慢长。'
              : '50 节英语阅读 + 写作。从重启基础到 B2 议论散文,带 IPA、词族、跨课交叉索引。Cmd-K 搜任何东西。'}
          </p>
          <div class="hero-cta">
            <a class="btn" href="#/lesson/${next ? next.id : 1}">${completed === 0 ? 'Start lesson 1 →' : 'Continue →'}</a>
            ${next ? `<div class="resume-card"><span class="resume-card-label">${completed === 0 ? 'First up' : 'Continue'}</span><span class="resume-card-text">L${next.id} · ${escapeHtml(next.title.en)}</span></div>` : ''}
          </div>
        </div>
        <div class="hero-canvas">
          <div class="progress-block">
            <div class="progress-block-label">your journey</div>
            <div class="progress-num">${completed}<small>/ ${lessons.length}</small></div>
            <div class="progress-bar"><span style="width:${pct}%"></span></div>
            <div class="progress-meta"><span>${pct}% done</span><span>${lessons.length - completed} left</span></div>
          </div>
          <div class="ink-character">${t === 'jr' ? 'A' : 'B'}</div>
        </div>
      </div>
    </section>`;
  }

  // ---------- Route: Course Map ----------
  function viewCourse() {
    const t = getTrack();
    if (!t) { location.hash = '#/profile'; return ''; }
    const lessons = currentLessons();
    const p = trackProgress(t);
    const next = lessonById(p.current, t) || lessons[0];

    // Group by CEFR
    const byCefr = {};
    for (const l of lessons) (byCefr[l.cefr] ??= []).push(l);
    const order = ['pre-A1', 'A1', 'A2', 'B1', 'B2'];
    const groups = order.filter(c => byCefr[c]);

    const cells = (list) => list.map(l => {
      let cls = 'cell';
      if (p.completed.includes(l.id)) cls += ' done';
      else if (next && l.id === next.id) cls += ' next';
      return `<a class="${cls}" href="#/lesson/${l.id}" title="L${l.id} · ${escapeHtml(l.title.en)}">${pad2(l.id)}</a>`;
    }).join('');

    return `
    <section class="course">
      <header class="course-head">
        <div>
          <div class="kicker">— Course map</div>
          <h2 style="margin-top:18px">${t === 'jr' ? '50 lessons, five gentle stages' : '50 lessons, four refining clusters'}<span class="small">${escapeHtml(t === 'jr' ? 'From "I am Mia" to looking back at it all.' : 'From "Who am I, now" to "Becoming fluent, becoming myself".')}</span></h2>
        </div>
        <p>${t === 'jr' ? '每一阶段都把上一阶段的词重新装进新的故事里 — 螺旋复现是这条路最温柔的设计。' : '每个 cluster 在更广的话题里复用上 cluster 的句法 — 阅读到第 50 课时,你写的每一句话都自然带着这一年的痕迹。'}</p>
      </header>
      <div class="cefr-stack">
        ${groups.map(c => `
          <div class="cefr-band">
            <div class="cefr-band-head">
              <span class="cefr-tag">${c}</span>
              <span class="cefr-count">${byCefr[c].length} lessons</span>
            </div>
            <div class="cefr-cells">${cells(byCefr[c])}</div>
          </div>
        `).join('')}
      </div>
    </section>`;
  }

  // ---------- Route: Lesson grid ----------
  function viewGrid() {
    const t = getTrack();
    if (!t) { location.hash = '#/profile'; return ''; }
    const params = parseHashQuery();
    const search = (params.q || '').toLowerCase().trim();
    const lessons = currentLessons();
    const p = trackProgress(t);
    const next = lessonById(p.current, t) || lessons[0];

    const matchedIds = search
      ? new Set(rankSearch(search, t).map(r => r.lessonId))
      : null;
    const filtered = lessons.filter(l => !matchedIds || matchedIds.has(l.id));

    const cards = filtered.map((l, i) => {
      let cls = 'lesson-card';
      if (p.completed.includes(l.id)) cls += ' completed';
      const isNext = next && l.id === next.id;
      if (isNext) cls += ' next';
      const tall = (i === 2 || isNext) && filtered.length > 5;
      if (tall) cls += ' tall';
      const cefr = l.cefr || 'A1';
      return `<a class="${cls}" href="#/lesson/${l.id}">
        <span class="card-id">No. ${pad2(l.id)}${isNext ? ' · Continue' : ''}</span>
        <div class="card-jp" style="font-family:var(--font-display-en)">${escapeHtml(l.title.en)}</div>
        ${tall ? `<div class="card-illust">${escapeHtml(l.title.en[0] || '')}</div>` : ''}
        <div class="card-meta">
          <span class="card-cn">${escapeHtml(l.title.cn)}</span>
          <span class="card-level">${cefr}</span>
        </div>
      </a>`;
    }).join('');

    return `
    <section class="grid-route">
      <aside class="gridrail">
        <div>
          <div class="gridrail-kicker">— ${t.toUpperCase()} · Lessons</div>
          <h2 class="gridrail-title">Browse 50.</h2>
        </div>
        <label class="gridrail-search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>
          <input id="grid-search" type="search" placeholder="search words, grammar, lines…" value="${escapeHtml(search)}">
        </label>
        ${next ? `<a class="resume-rail-card" href="#/lesson/${next.id}">
          <div class="resume-rail-tag">Continue</div>
          <div class="resume-rail-title">L${next.id} · ${escapeHtml(next.title.en)}</div>
          <div class="resume-rail-meta">${t.toUpperCase()} · ${escapeHtml(next.title.cn)}</div>
          <span class="resume-rail-cta">resume →</span>
        </a>` : ''}
      </aside>
      <div class="grid-wrap">
        <div class="grid-bar">
          <div class="grid-bar-left"><strong>${filtered.length}</strong> ${filtered.length === lessons.length ? 'lessons' : 'match'} · <strong>${p.completed.length}</strong> done · <strong>${lessons.length - p.completed.length}</strong> left</div>
          ${search ? `<a class="deep-search-link" href="#/search?q=${encodeURIComponent(search)}">deep search →</a>` : ''}
        </div>
        <div class="grid">${cards || '<p style="padding:24px;color:var(--ink-3)">No matches.</p>'}</div>
      </div>
    </section>`;
  }
  function bindGridSearch() {
    const input = document.getElementById('grid-search');
    if (!input) return;
    let to;
    input.addEventListener('input', () => {
      clearTimeout(to);
      to = setTimeout(() => {
        const q = input.value.trim();
        history.replaceState(null, '', q ? '#/grid?q=' + encodeURIComponent(q) : '#/grid');
        navigate();
      }, 200);
    });
  }

  // ---------- Route: Lesson Reader ----------
  function viewLesson(id) {
    const t = getTrack();
    if (!t) { location.hash = '#/profile'; return ''; }
    const lesson = lessonById(id, t);
    if (!lesson) {
      return `<section class="reader-route"><div class="reader-main"><h1 class="lesson-title">Lesson ${id} not found</h1><p style="margin-top:14px;color:var(--ink-3)">No such lesson in the ${t.toUpperCase()} track. <a href="#/grid" class="txt-link">Back to lessons →</a></p></div></section>`;
    }
    const lessons = currentLessons();
    const idx = lessons.findIndex(l => l.id === lesson.id);
    const prev = idx > 0 ? lessons[idx - 1] : null;
    const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
    const p = trackProgress(t);
    const isCompleted = p.completed.includes(lesson.id);

    const articlesHtml = (lesson.articles || []).map((article, ai) => {
      const groupId = (article.kind === 'main' ? 'main' : 'sub') + '-' + ai;
      const sentences = (article.sentences || []).map((s, si) =>
        `<div class="sentence" data-group="${groupId}" data-index="${si}" data-anchor="sent-${groupId}-${si}">
          <div class="jp-text en-text">${annotateEn(s.en)}</div>
          ${s.ipa ? `<div class="romaji ipa-line">${escapeHtml(s.ipa)}</div>` : ''}
          ${s.phonicsHint ? `<div class="phonics-hint">${escapeHtml(s.phonicsHint)}</div>` : ''}
          <div class="translation">${escapeHtml(s.cn)}</div>
        </div>`
      ).join('');
      return `<section class="article" data-group="${groupId}">
        <div class="sec-label">${article.kind === 'main' ? 'Main reading' : 'Companion'}</div>
        <h2 class="article-title">${escapeHtml(article.title.en)}<span class="small">${escapeHtml(article.title.cn)}</span></h2>
        <div class="sentence-list">${sentences}</div>
      </section>`;
    }).join('');

    let dialogueHtml = '';
    if (lesson.dialogue && (lesson.dialogue.lines || []).length) {
      const lines = lesson.dialogue.lines.map((line, i) =>
        `<div class="dialogue-line" data-group="dialogue" data-index="${i}" data-anchor="dlg-${i}">
          <div class="speaker">${escapeHtml(line.speaker)}</div>
          <div class="jp-text en-text">${annotateEn(line.en)}</div>
          ${line.ipa ? `<div class="romaji ipa-line">${escapeHtml(line.ipa)}</div>` : ''}
          <div class="translation">${escapeHtml(line.cn)}</div>
        </div>`
      ).join('');
      dialogueHtml = `<section class="article" data-group="dialogue">
        <div class="sec-label">Dialogue</div>
        <div class="dialogue-scene">${escapeHtml(lesson.dialogue.scene.en)} / ${escapeHtml(lesson.dialogue.scene.cn)}</div>
        ${lines}
      </section>`;
    }

    let questionsHtml = '';
    if ((lesson.questions || []).length) {
      questionsHtml = `<section>
        <div class="sec-label">Comprehension</div>
        ${lesson.questions.map((qa, i) => `
          <div class="question" data-anchor="q-${i}">
            <div class="question-q">
              <span class="q-mark">Q${i + 1}</span>
              <div class="jp-text en-text" style="font-size:18px">${annotateEn(qa.q.en)}</div>
              ${qa.q.ipa ? `<div class="romaji ipa-line">${escapeHtml(qa.q.ipa)}</div>` : ''}
              <div class="translation">${escapeHtml(qa.q.cn)}</div>
            </div>
            <div class="question-a">
              <span class="q-mark">A</span>
              <div class="jp-text en-text" style="font-size:18px">${annotateEn(qa.a.en)}</div>
              ${qa.a.ipa ? `<div class="romaji ipa-line">${escapeHtml(qa.a.ipa)}</div>` : ''}
              <div class="translation">${escapeHtml(qa.a.cn)}</div>
              ${qa.hint ? `<div class="question-hint">${escapeHtml(qa.hint)}</div>` : ''}
            </div>
          </div>`).join('')}
      </section>`;
    }

    const vocabHtml = (lesson.vocabulary || []).map((v, vi) => {
      const phonicsLine = (v.phonics || []).map(p => `<span class="phon"><b>${escapeHtml(p.letters)}</b><i>${escapeHtml(p.sound)}</i></span>`).join('');
      return `<div class="vocab-row" data-anchor="vocab-${vi}">
        <span class="v-jp" style="font-family:var(--font-display-en)">${escapeHtml(v.text)}</span>
        <span class="v-kana phonics-cell">${phonicsLine || ''}</span>
        <span class="v-romaji ipa-cell">${escapeHtml(v.ipa || '')}</span>
        <span class="v-pos">${escapeHtml(v.pos || '')}</span>
        <span class="v-mean">${escapeHtml(v.meaning)}</span>
      </div>`;
    }).join('');

    const grammarHtml = (lesson.grammar || []).map((g, gi) =>
      `<div class="grammar-point" data-anchor="grammar-${gi}">
        <div class="grammar-pat-row">
          <span class="grammar-pat" style="font-family:var(--font-mono)">${escapeHtml(g.pattern)}</span>
          <span class="grammar-name">${escapeHtml(g.name)}</span>
        </div>
        <div class="grammar-explain">${escapeHtml(g.explain)}</div>
        ${(g.examples || []).length ? `<div class="grammar-examples">${
          g.examples.map(e => `<div class="grammar-example"><div class="ex-jp" style="font-family:var(--font-display-en)">${escapeHtml(e.en)}</div><div class="ex-cn">${escapeHtml(e.cn)}</div></div>`).join('')
        }</div>` : ''}
      </div>`
    ).join('');

    const goalsHtml = (lesson.goals || []).map(g => `<li>${escapeHtml(g)}</li>`).join('');
    const spotsHtml = (lesson.grammar || []).slice(0, 6).map(g =>
      `<div class="spot"><div class="spot-pat" style="font-family:var(--font-mono)">${escapeHtml(g.pattern)}</div><div class="spot-name">${escapeHtml(g.name)}</div></div>`
    ).join('');
    const ctxVocabHtml = (lesson.vocabulary || []).slice(0, 14).map(v => {
      const reading = [v.ipa, v.cefr].filter(Boolean).map(escapeHtml).join(' · ');
      return `<div class="ctx-vocab-item">
        <div class="v-head">
          <span class="v-jp">${escapeHtml(v.text)}</span>
          ${reading ? `<span class="v-reading">${reading}</span>` : ''}
        </div>
        <span class="v-mean">${escapeHtml(v.meaning)}</span>
      </div>`;
    }).join('');

    const prefs = getDisplayPrefs();

    const navFoot = `
      <div class="lesson-nav-foot">
        ${prev ? `<a href="#/lesson/${prev.id}" class="prev"><span class="nav-tag">← L${prev.id}</span><span class="nav-title">${escapeHtml(prev.title.en)}</span></a>` : '<span></span>'}
        ${next ? `<a href="#/lesson/${next.id}" class="next"><span class="nav-tag">L${next.id} →</span><span class="nav-title">${escapeHtml(next.title.en)}</span></a>` : '<span></span>'}
      </div>`;

    return `
    <section class="reader-route" data-lesson-id="${lesson.id}">
      <main class="reader-main">
        <header class="reader-head">
          <div>
            <div class="crumb"><a href="#/grid">${t.toUpperCase()} lessons</a><span class="sep">/</span><span>L${lesson.id}</span></div>
            <div class="lesson-num">${t.toUpperCase()} — Lesson ${pad2(lesson.id)} · ${lesson.cefr || 'A1'}${isCompleted ? ' · done' : ''}</div>
            <h1 class="lesson-title" style="font-family:var(--font-display-en)">${escapeHtml(lesson.title.en)}</h1>
            <div class="lesson-en">${escapeHtml(lesson.title.cn)}</div>
          </div>
          <div class="reader-actions">
            <button class="icon-btn ${isCompleted ? 'active' : ''}" id="mark-done" title="${isCompleted ? 'completed' : 'mark complete'}">
              ${isCompleted
                ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>'
                : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/></svg>'}
            </button>
          </div>
        </header>

        ${articlesHtml}
        ${dialogueHtml}
        ${questionsHtml}

        <div class="sec-label">Vocabulary <span style="color:var(--ink-4);letter-spacing:0.05em;text-transform:none">${(lesson.vocabulary || []).length} entries</span></div>
        <div class="vocab-grid">${vocabHtml}</div>

        <div class="sec-label">Grammar</div>
        <div>${grammarHtml}</div>

        ${navFoot}
      </main>

      <aside class="ctxrail">
        <div class="ctx-toggles">
          <button class="toggle ${prefs.phonics ? 'active' : ''}" data-pref="phonics">PHONICS</button>
          <button class="toggle ${prefs.ipa ? 'active' : ''}" data-pref="ipa">IPA</button>
          <button class="toggle ${prefs.cn ? 'active' : ''}" data-pref="cn">中文</button>
        </div>

        <div class="meta-card">
          <div class="meta-card-title">Goals</div>
          <ul class="goals">${goalsHtml || '<li style="color:var(--ink-4)">—</li>'}</ul>
        </div>

        <div class="meta-card">
          <div class="meta-card-title">Grammar <small>${(lesson.grammar || []).length} points</small></div>
          <div class="spot-list">${spotsHtml}</div>
        </div>

        <div class="meta-card" style="flex:1">
          <div class="meta-card-title">Vocabulary <small>${(lesson.vocabulary || []).length} entries</small></div>
          <div class="ctx-vocab-list">${ctxVocabHtml}</div>
        </div>
      </aside>

      <div class="audio-rail">
        <button class="play" id="audio-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
        <div class="audio-rail-info">
          <div class="audio-now-block">
            <div class="audio-now-label">Now reading</div>
            <div class="audio-now-text" id="audio-now-text">click any sentence to play</div>
          </div>
        </div>
        <div class="audio-actions">
          <select id="loop-select" title="Loop count">
            <option value="1">1×</option><option value="2">2×</option><option value="3">3×</option><option value="5">5×</option><option value="inf">∞</option>
          </select>
          <select id="speed-select" title="Speed">
            <option value="0.7">0.7×</option><option value="0.85">0.85×</option><option value="0.9">0.9×</option><option value="1.0">1.0×</option>
          </select>
        </div>
      </div>
    </section>`;
  }

  function bindLesson(lesson) {
    if (!lesson) return;
    applyDisplayPrefs(getDisplayPrefs());
    TTS.attachReadout(document.getElementById('audio-now-text'));

    const playables = [];
    document.querySelectorAll('.reader-main .sentence, .reader-main .dialogue-line').forEach(el => {
      const group = el.dataset.group;
      const index = parseInt(el.dataset.index, 10);
      let text = '';
      if (group === 'dialogue') text = lesson.dialogue?.lines?.[index]?.en || '';
      else {
        const m = group.match(/^(main|sub)-(\d+)$/);
        if (m) text = lesson.articles?.[parseInt(m[2], 10)]?.sentences?.[index]?.en || '';
      }
      const item = { el, text };
      el.addEventListener('click', () => TTS.playSingle(item));
      playables.push(item);
    });
    TTS.setAllItems(playables);

    document.getElementById('audio-play')?.addEventListener('click', () => TTS.playAll());

    const loopSel = document.getElementById('loop-select');
    if (loopSel) {
      loopSel.value = (() => { try { return localStorage.getItem(LS.loop) || '1'; } catch { return '1'; } })();
      loopSel.addEventListener('change', () => TTS.setLoopCount(loopSel.value));
    }
    const speedSel = document.getElementById('speed-select');
    if (speedSel) {
      speedSel.value = String(TTS.getRate());
      speedSel.addEventListener('change', () => TTS.setRate(parseFloat(speedSel.value)));
    }
    document.querySelectorAll('.ctx-toggles .toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.pref;
        const prefs = getDisplayPrefs();
        prefs[key] = !prefs[key];
        setDisplayPrefs(prefs);
        btn.classList.toggle('active', prefs[key]);
      });
    });
    document.getElementById('mark-done')?.addEventListener('click', () => {
      markCompleted(lesson.id);
      const btn = document.getElementById('mark-done');
      btn.classList.add('active');
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
    });

    // Anchor jump from search/popover
    const focusAnchor = (parseHashQuery() || {}).focus;
    if (focusAnchor) {
      requestAnimationFrame(() => {
        const target = document.querySelector('.reader-main [data-anchor="' + focusAnchor + '"]');
        if (!target) return;
        const rect = target.getBoundingClientRect();
        window.scrollBy({ top: rect.top - window.innerHeight * 0.28, behavior: 'instant' });
        target.classList.add('focus-flash');
        setTimeout(() => target.classList.remove('focus-flash'), 2400);
      });
    }
  }

  // ---------- Route: Reference ----------
  function viewReference() {
    const t = getTrack();
    if (!t) { location.hash = '#/profile'; return ''; }
    const lessons = currentLessons();

    const vocab = [];
    lessons.forEach(l => (l.vocabulary || []).forEach((v, vi) => {
      vocab.push({ ...v, lessonId: l.id, vi });
    }));
    vocab.sort((a, b) => (a.text || '').localeCompare(b.text || ''));

    const grammar = [];
    lessons.forEach(l => (l.grammar || []).forEach(g => grammar.push({ ...g, lessonId: l.id, cefr: l.cefr })));

    const vocabRows = vocab.slice(0, 200).map(v =>
      `<a class="ref-vocab-row" href="#/lesson/${v.lessonId}?focus=vocab-${v.vi}">
        <span style="font-family:var(--font-display-en);font-size:16px">${escapeHtml(v.text)}</span>
        <span style="font-family:var(--font-mono);color:var(--ink-3);font-size:11px">${escapeHtml(v.ipa || '')}</span>
        <span style="font-family:var(--font-mono);font-size:9px;color:var(--ink-3);letter-spacing:0.06em;padding:2px 8px;border:1px solid var(--line);border-radius:999px;text-align:center;justify-self:start">${escapeHtml(v.pos || '')}</span>
        <span style="font-family:var(--font-body-jp);font-size:13px;color:var(--ink-2)">${escapeHtml(v.meaning)}</span>
        <span style="font-family:var(--font-mono);font-size:11px;color:var(--ink-4);text-align:right">L${pad2(v.lessonId)}</span>
      </a>`
    ).join('');

    const gramCards = grammar.slice(0, 24).map(g =>
      `<a class="gram-card" href="#/lesson/${g.lessonId}">
        <span class="gram-pat" style="font-family:var(--font-mono)">${escapeHtml(g.pattern)}</span>
        <h4 class="gram-name">${escapeHtml(g.name)}</h4>
        <p class="gram-desc">${escapeHtml((g.explain || '').slice(0, 130))}${(g.explain || '').length > 130 ? '…' : ''}</p>
        <div class="gram-meta"><span>L${pad2(g.lessonId)} · ${g.cefr}</span><span>${t.toUpperCase()}</span></div>
      </a>`
    ).join('');

    return `
    <section class="ref-route">
      <header class="ref-head">
        <div>
          <div class="kicker">— Reference</div>
          <h2 style="margin-top:14px">Vocab and grammar.<span class="small">${vocab.length} words · ${grammar.length} grammar points · cross-linked.</span></h2>
        </div>
      </header>
      <div class="ref-split">
        <section>
          <div class="ref-section-head"><h3>Vocabulary</h3><small>${vocab.length} sorted A–Z</small></div>
          <div class="ref-vocab-table">${vocabRows}</div>
          ${vocab.length > 200 ? `<p style="margin-top:14px;font-family:var(--font-mono);font-size:11px;color:var(--ink-4)">Showing first 200. Use search.</p>` : ''}
        </section>
        <section>
          <div class="ref-section-head"><h3>Grammar</h3><small>${grammar.length} patterns</small></div>
          <div class="gram-deck">${gramCards}</div>
          ${grammar.length > 24 ? `<p style="margin-top:14px;font-family:var(--font-mono);font-size:11px;color:var(--ink-4)">Showing first 24.</p>` : ''}
        </section>
      </div>
    </section>`;
  }

  // ---------- Route: Search ----------
  function viewSearch() {
    const t = getTrack();
    if (!t) { location.hash = '#/profile'; return ''; }
    const params = parseHashQuery();
    const q = (params.q || '').trim();
    const results = q ? rankSearch(q, t) : [];
    const groups = { lesson: [], vocab: [], grammar: [], sentence: [] };
    for (const r of results) (groups[r.kind] ??= []).push(r);

    function renderRow(r) {
      const href = '#/lesson/' + r.lessonId + (r.anchor ? '?focus=' + encodeURIComponent(r.anchor) : '');
      return `<a class="search-row" href="${href}">
        <span class="search-row-kind">${r.kind}</span>
        <div class="search-row-body">
          <div class="search-row-jp">${highlightMatch(r.jp || '', q)}</div>
          <div class="search-row-meta">${highlightMatch(r.label || '', q)}</div>
        </div>
        <span class="search-row-lesson">L${pad2(r.lessonId)}</span>
      </a>`;
    }
    const labels = { lesson: 'Lessons', vocab: 'Vocabulary', grammar: 'Grammar', sentence: 'Lines' };
    const blocks = Object.keys(labels).filter(k => groups[k].length).map(k =>
      `<section class="search-group">
        <header class="search-group-head"><span class="kicker">${labels[k]}</span><small>${groups[k].length} matches</small></header>
        ${groups[k].slice(0, 50).map(renderRow).join('')}
      </section>`
    ).join('');

    return `
    <section class="search-route">
      <header class="search-head">
        <div>
          <div class="kicker">— Deep search · ${t.toUpperCase()} only</div>
          <h2 style="margin-top:14px">「${escapeHtml(q || '…')}」<span class="small">${q ? results.length + ' matches' : 'Search words, phonics, IPA, grammar patterns, sentence text.'}</span></h2>
        </div>
        <label class="search-input-wrap">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>
          <input id="search-input" type="search" placeholder="search…" value="${escapeHtml(q)}" autocomplete="off">
        </label>
      </header>
      <div class="search-results">
        ${q ? (blocks || '<p class="search-empty">No matches.</p>') : '<div class="search-empty-tip"><p>Try <strong>cat</strong>, <strong>future</strong>, <strong>regret</strong>, or <strong>passive voice</strong>.</p></div>'}
      </div>
    </section>`;
  }
  function bindSearchPage() {
    const input = document.getElementById('search-input');
    if (!input) return;
    input.focus();
    let to;
    input.addEventListener('input', () => {
      clearTimeout(to);
      to = setTimeout(() => {
        const q = input.value.trim();
        history.replaceState(null, '', q ? '#/search?q=' + encodeURIComponent(q) : '#/search');
        navigate();
      }, 150);
    });
    input.addEventListener('keydown', (e) => { if (e.key === 'Escape') history.back(); });
  }

  // ---------- Word popover ----------
  function ensurePopoverRoot() {
    let root = document.getElementById('wpop');
    if (root) return root;
    root = document.createElement('div');
    root.id = 'wpop';
    root.className = 'wpop hidden';
    document.body.appendChild(root);
    document.addEventListener('mousedown', (e) => {
      if (root.classList.contains('hidden')) return;
      if (e.target instanceof Node && root.contains(e.target)) return;
      closePopover();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePopover(); });
    window.addEventListener('hashchange', closePopover);
    window.addEventListener('scroll', closePopover, { passive: true });
    return root;
  }
  function closePopover() {
    const r = document.getElementById('wpop');
    if (r) r.classList.add('hidden');
  }
  function openPopover(anchor, word) {
    const root = ensurePopoverRoot();
    const occs = lookupVocab(word);
    const t = getTrack();
    const currentLessonId = (() => {
      const m = (location.hash || '').match(/^#\/lesson\/(\d+)/);
      return m ? parseInt(m[1], 10) : null;
    })();
    const primary = occs.find(o => o.lessonId === currentLessonId) || occs[0] || null;

    let head;
    if (primary) {
      const phonicsHtml = (primary.phonics || []).map(p => `<span class="phon"><b>${escapeHtml(p.letters)}</b><i>${escapeHtml(p.sound)}</i></span>`).join('');
      head = `<div class="wpop-head">
        <div class="wpop-jp">${escapeHtml(word)}</div>
        ${phonicsHtml ? `<div class="wpop-phonics">${phonicsHtml}</div>` : ''}
        ${primary.ipa ? `<div class="wpop-reading">${escapeHtml(primary.ipa)}</div>` : ''}
        <div class="wpop-mean">${escapeHtml(primary.meaning)}${primary.pos ? `<span class="wpop-pos">${escapeHtml(primary.pos)}</span>` : ''}</div>
        ${primary.example ? `<div class="wpop-example">"${escapeHtml(primary.example)}"</div>` : ''}
      </div>`;
    } else {
      head = `<div class="wpop-head">
        <div class="wpop-jp">${escapeHtml(word)}</div>
        <div class="wpop-empty">Not in vocabulary index — search across all lessons →</div>
      </div>`;
    }
    const others = occs.filter(o => o.lessonId !== currentLessonId);
    const occHtml = others.length
      ? `<div class="wpop-occ">
          <div class="wpop-occ-label">Also in ${others.length} other lesson${others.length === 1 ? '' : 's'}</div>
          ${others.slice(0, 6).map(o => `<a class="wpop-occ-row" href="#/lesson/${o.lessonId}?focus=vocab-${o.vi}">
            <span class="wpop-occ-l">L${pad2(o.lessonId)}</span>
            <span class="wpop-occ-t">${escapeHtml(o.lessonTitle)}</span>
          </a>`).join('')}
        </div>`
      : '';
    const cta = `<div class="wpop-foot"><a class="wpop-search" href="#/search?q=${encodeURIComponent(word)}">find every use →</a></div>`;
    root.innerHTML = head + occHtml + cta;
    root.classList.remove('hidden');

    const margin = 12;
    const a = anchor.getBoundingClientRect();
    const r = root.getBoundingClientRect();
    let left = a.left + a.width / 2 - r.width / 2;
    let top = a.bottom + 10;
    if (top + r.height + margin > window.innerHeight) top = a.top - r.height - 10;
    left = Math.max(margin, Math.min(left, window.innerWidth - r.width - margin));
    top = Math.max(margin, top);
    root.style.left = left + 'px';
    root.style.top = top + 'px';

    root.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closePopover()));
  }
  function wireWordClicks() {
    document.addEventListener('click', (e) => {
      const t = e.target instanceof HTMLElement ? e.target : null;
      if (!t) return;
      const word = t.closest('.kchar.word');
      if (!word) return;
      const sentence = word.closest('.sentence, .dialogue-line');
      if (!sentence) return;
      e.stopPropagation();
      e.preventDefault();
      const wt = word.dataset.word || word.textContent.trim().toLowerCase();
      if (wt) openPopover(word, wt);
    }, true);
  }

  // ---------- SW + offline indicator ----------
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
  function wireOffline() {
    const update = () => {
      const pill = document.getElementById('tts-status');
      if (!pill) return;
      if (!navigator.onLine) { pill.textContent = 'offline · cached'; pill.classList.add('offline'); }
      else { pill.classList.remove('offline'); }
    };
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    update();
  }

  // ---------- Router ----------
  function parseHashQuery() {
    const h = location.hash || '';
    const q = h.split('?')[1];
    if (!q) return {};
    const out = {};
    q.split('&').forEach(kv => {
      const [k, v] = kv.split('=');
      if (k) out[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
    return out;
  }
  function navigate() {
    TTS.reset();
    // Re-apply track class on every navigation — defends against late-loaded
    // CSS, hashchange replays, and stale class state from previous routes.
    setTrack(getTrack());
    const hash = location.hash || '#/';
    const path = hash.split('?')[0];
    let html = ''; let onMount = null;

    // Force profile picker first time
    if (!getTrack() && path !== '#/profile') {
      location.hash = '#/profile';
      return;
    }

    if (path === '#/profile') { html = viewProfile(); onMount = bindProfile; }
    else if (path === '#/' || path === '') html = viewHome();
    else if (path === '#/course') html = viewCourse();
    else if (path === '#/grid') { html = viewGrid(); onMount = bindGridSearch; }
    else if (path === '#/reference') html = viewReference();
    else if (path === '#/search') { html = viewSearch(); onMount = bindSearchPage; }
    else if (path.startsWith('#/lesson/')) {
      const id = parseInt(path.slice('#/lesson/'.length), 10);
      const lesson = lessonById(id);
      html = viewLesson(id);
      onMount = () => bindLesson(lesson);
    } else {
      html = `<section class="home"><div class="hero"><div class="hero-text">
        <div class="hero-kicker">404</div>
        <h1 class="hero-title">Page not found.</h1>
        <a class="btn" href="#/">Back home →</a>
      </div></div></section>`;
    }

    document.getElementById('app').innerHTML = html;
    renderTopNav();
    if (onMount) onMount();
    window.scrollTo({ top: 0, behavior: 'instant' });
    applyDisplayPrefs(getDisplayPrefs());
  }

  // ---------- Boot ----------
  document.addEventListener('DOMContentLoaded', () => {
    setTrack(getTrack()); // applies body class
    renderFooter();
    navigate();
    wireOffline();
    wireWordClicks();
    registerSW();
  });
  window.addEventListener('hashchange', () => { closePopover(); navigate(); });
})();
