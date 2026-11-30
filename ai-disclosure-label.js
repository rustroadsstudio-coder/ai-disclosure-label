/*! AI Disclosure Label v0.3 · MIT License with Commons Clause (free to use; not for resale) · https://github.com/rustroadsstudio-coder/ai-disclosure-label */
(function () {
  'use strict';
  if (window.customElements && customElements.get('ai-disclosure-label')) return;

  var VERSION = '0.3';
  var CATS = ['art2d','art3d','animation','design','level','writing','music','sfx','voice','code','qa','localization','marketing'];
  // Optional breakdown of each category. If any part is rated, the category's level is calculated from its parts.
  var SUBS = {
    art2d: [['concept', 'Concept art'], ['sprites', 'Sprites & illustrations'], ['ui', 'UI & icons'], ['backgrounds', 'Backgrounds']],
    art3d: [['models', 'Models'], ['textures', 'Textures & materials'], ['environments', 'Environments & props']],
    animation: [['characters', 'Character animation'], ['cutscenes', 'Cutscenes & cinematics'], ['vfx', 'Visual effects']],
    design: [['mechanics', 'Mechanics & rules'], ['balance', 'Balance & economy'], ['progression', 'Progression & difficulty']],
    level: [['maps', 'Maps & levels'], ['quests', 'Quests & missions'], ['encounters', 'Encounters & placement']],
    writing: [['story', 'Story & lore'], ['dialogue', 'Dialogue'], ['ui_text', 'UI text & tutorials'], ['flavor', 'Item & flavor text']],
    music: [['soundtrack', 'Soundtrack'], ['adaptive', 'Menu & adaptive music']],
    sfx: [['effects', 'Effects'], ['ambience', 'Ambience'], ['ui_sounds', 'UI sounds']],
    voice: [['characters', 'Character voices'], ['narration', 'Narration']],
    code: [['gameplay', 'Gameplay code'], ['engine', 'Engine & tools'], ['network', 'Networking & servers'], ['optimization', 'Optimization & bug fixing']],
    qa: [['playtest', 'Automated playtesting'], ['bugs', 'Bug finding & triage']],
    localization: [['text', 'Text translation'], ['voices', 'Localized voices']],
    marketing: [['video', 'Trailers & video'], ['images', 'Screenshots & capsule art'], ['copy', 'Store & press text'], ['social', 'Social media']]
  };
  // How much each category matters, by genre (3 = core, 2 = secondary, 1 = support), in CATS order. Only a starting point: every weight can be changed.
  var GENRES = {
    other:     ['Other / general',        [3,3,2,3,3,3,2,2,2,2,1,2,1]],
    action:    ['Action & platformer',    [3,2,3,3,3,1,2,2,1,2,1,1,1]],
    shooter:   ['Shooter',                [2,3,3,3,3,1,2,3,2,2,1,1,1]],
    rpg:       ['RPG',                    [3,3,2,3,3,3,2,2,2,2,1,2,1]],
    adventure: ['Adventure & narrative',  [3,2,2,2,2,3,2,2,3,1,1,2,1]],
    vn:        ['Visual novel',           [3,1,1,1,1,3,2,1,2,1,1,3,1]],
    strategy:  ['Strategy & simulation',  [2,2,1,3,3,2,2,2,1,3,2,2,1]],
    puzzle:    ['Puzzle',                 [2,1,1,3,3,1,2,2,1,2,1,1,1]],
    horror:    ['Horror',                 [3,3,3,2,3,3,3,3,2,1,1,2,1]],
    rhythm:    ['Rhythm & music',         [2,2,2,3,3,1,3,2,1,2,1,1,1]],
    sports:    ['Sports & racing',        [2,3,3,3,2,1,2,3,2,2,1,1,1]],
    casual:    ['Casual & mobile',        [3,1,2,3,3,1,2,2,1,2,1,2,2]],
    cards:     ['Card & board',           [3,1,1,3,1,2,2,1,1,2,1,2,1]],
    sandbox:   ['Sandbox & survival',     [2,3,2,3,3,1,2,2,1,3,1,1,1]]
  };
  var THEMES = {
    neutral: { bg:['#DCEBFA','#9CC3EE','#5A9AE0','#2B6CC4','#123F7A'], fg:['#0d2a4d','#0d2a4d','#0b1f3a','#ffffff','#ffffff'], accent:'#2B6CC4' },
    classic: { bg:['#038141','#85BB2F','#FECB02','#EE8100','#E63E11'], fg:['#ffffff','#1f2d06','#3b2f00','#2b1700','#ffffff'], accent:'#038141' },
    mono:    { bg:['#ECEDEF','#C5C8CD','#8E939B','#585D66','#24272C'], fg:['#1d2024','#1d2024','#101215','#ffffff','#ffffff'], accent:'#585D66' }
  };
  var TEXT = {
    title: 'AI use', more: 'Show details', byCat: 'By area', weight: 'Weight', na: 'Not used', tap: 'Tap an area to see what AI did there.',
    flags: 'Indicators', yes: 'yes', no: 'no', updated: 'Updated', how: 'How we use AI', tools: 'Tools', close: 'Close',
    genre: 'Genre', preset: 'genre weights', custom: 'custom weights',
    empty: 'No AI disclosure data',
    weights: { 1: 'support', 2: 'secondary', 3: 'core' },
    grades: {
      A: ['Human-made', 'No AI, or only trivial uses (spellcheck, autocomplete).'],
      B: ['AI-assisted', 'AI suggests or corrects; people create and decide.'],
      C: ['Collaboration', 'AI generates parts or drafts; a person rewrites and validates everything.'],
      D: ['AI-generated, supervised', 'AI generates most of it; a person reviews and fixes it.'],
      E: ['AI-generated', 'AI generates almost everything; minimal or no human review.']
    },
    cats: {
      art2d: ['2D art', 'Concept art, sprites, illustrations, UI'],
      art3d: ['3D art', 'Models, textures, materials, environments'],
      animation: ['Animation & VFX', 'Character animation, cutscenes, visual effects'],
      design: ['Game design & systems', 'Mechanics, rules, balance, economy, progression'],
      level: ['Level & world design', 'Maps, levels, quests, encounters'],
      writing: ['Story & text', 'Story, dialogue, in-game text'],
      music: ['Music', 'Soundtrack'],
      sfx: ['Sound effects', 'Effects, ambience, UI sounds'],
      voice: ['Voice acting', 'Character voices, narration, dubbing'],
      code: ['Code', 'Game programming, engine, tools, servers'],
      qa: ['Testing & QA', 'Playtesting, finding and fixing bugs'],
      localization: ['Localization', 'Translation into other languages'],
      marketing: ['Marketing & store', 'Trailer, screenshots, capsules, store page, social media']
    },
    flagNames: {
      live_generation: ['Live generative AI during play', 'The game generates content with AI while you play (not pre-generated).'],
      ai_characters: ['Conversational AI characters', 'You can talk to characters whose replies are generated by AI.'],
      guardrails: ['Filters for live content', 'Safeguards against illegal or inappropriate live-generated content.'],
      real_likeness: ['Real voices or faces recreated', 'AI recreates the voice or likeness of real people.'],
      player_data_training: ['Trains on player data', 'Player data is used to train AI models.'],
      human_accountable: ['Accountable human team', 'A named person or team answers for the content.']
    }
  };
  var FLAGS = Object.keys(TEXT.flagNames);

  var clampL = function (v) { return Math.max(0, Math.min(4, +v)); };
  var rated = function (v) { return v !== null && v !== undefined && v !== ''; };
  // A category's level: from its parts if any is rated (their average, but never more than one letter better than the worst part); otherwise its own level
  function catLevel(c) {
    if (!c) return null;
    var ls = [];
    if (c.subs) for (var k in c.subs) if (rated(c.subs[k])) ls.push(clampL(c.subs[k]));
    if (ls.length) {
      var avg = ls.reduce(function (a, b) { return a + b; }, 0) / ls.length, mx = Math.max.apply(null, ls);
      return Math.max(Math.floor(avg + 0.5), mx - 1);
    }
    return rated(c.level) ? clampL(c.level) : null;
  }
  // Overall grade: weighted average of the category levels (A=0 … E=4), rounded to a letter.
  // Floor rule: the grade can't be more than one letter better than the worst CORE (weight 3) category.
  function compute(d) {
    var cats = (d && d.categories) || {}, sw = 0, s = 0, worst = -1;
    CATS.forEach(function (id) {
      var l = catLevel(cats[id]); if (l === null) return;
      var w = [1, 2, 3].indexOf(+cats[id].weight) >= 0 ? +cats[id].weight : 2;
      sw += w; s += w * l;
      if (w === 3 && l > worst) worst = l;
    });
    if (!sw) return null;
    var S = s / sw;
    var base = S < 0.5 ? 0 : S < 1.5 ? 1 : S < 2.5 ? 2 : S < 3.5 ? 3 : 4;
    var idx = Math.max(base, worst - 1);
    return { score: S, sum: s, weights: sw, base: base, index: idx, letter: 'ABCDE'.charAt(idx), floor: idx > base, worstPrimary: worst };
  }
  // Are the weights the ones suggested for the genre?
  function presetWeights(d) {
    var g = GENRES[d && d.genre]; if (!g) return false;
    return CATS.every(function (id, i) { var c = d.categories && d.categories[id]; return !c || +c.weight === g[1][i]; });
  }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//i.test(String(u || '')) ? String(u) : ''; }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    try { return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch (e) { return iso; }
  }

  var CSS = '' +
    ':host{display:inline-block;position:relative;max-width:100%;vertical-align:top;font-family:var(--aidl-font,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif);line-height:1.35;text-align:left}' +
    '.w{position:relative;--bg:#ffffff;--fg:#15181d;--muted:#5f6672;--line:#dfe3e8;--soft:#eef1f4;color:var(--fg)}' +
    '.w.dark{--bg:#161a21;--fg:#eef1f5;--muted:#9aa3af;--line:#2d333c;--soft:#222831}' +
    'button{font:inherit;color:inherit}' +
    '.badge{display:inline-flex;align-items:center;gap:10px;padding:6px 8px 6px 12px;border:1px solid var(--line);border-radius:var(--aidl-radius,12px);background:var(--bg);cursor:pointer;min-height:48px}' +
    '.badge:hover{border-color:var(--muted)}' +
    '.badge:focus-visible,.mini:focus-visible,.x:focus-visible,a:focus-visible{outline:2px solid var(--acc);outline-offset:2px}' +
    '.lbl{font-weight:700;font-size:13px;white-space:nowrap}' +
    '.scale{display:flex;align-items:center}' +
    '.cell{width:24px;height:28px;display:grid;place-items:center;font-weight:700;font-size:13px}' +
    '.cell:first-child{border-radius:6px 0 0 6px}.cell:last-child{border-radius:0 6px 6px 0}' +
    '.cell.on{width:32px;height:38px;font-size:19px;border-radius:7px;box-shadow:0 0 0 2px var(--bg),0 0 0 3.5px var(--fg);position:relative;z-index:1}' +
    '.mini{width:34px;height:34px;border-radius:50%;border:0;display:grid;place-items:center;font-weight:800;font-size:17px;cursor:pointer;box-shadow:0 0 0 1px var(--line)}' +
    '.card{margin-top:8px;width:580px;max-width:var(--aidl-max-width,calc(100vw - 24px));border:1px solid var(--line);border-radius:14px;background:var(--bg);padding:16px 18px;box-sizing:border-box}' +
    '.full .card{margin-top:0}' +
    '.hint{font-size:11.5px;color:var(--muted);margin:-2px 0 6px}' +
    // the badge's card opens as a pop-up above or below, so the badge never moves
    '.pop .card{position:absolute;z-index:2147483000;margin:0;max-height:calc(100vh - 90px);overflow:auto;box-shadow:0 12px 40px rgba(0,0,0,.25)}' +
    '.pop.up .card{bottom:calc(100% + 8px)}.pop.down .card{top:calc(100% + 8px)}.pop.r .card{right:0}.pop.l .card{left:0}' +
    '.head{display:flex;gap:14px;align-items:center}' +
    '.big{width:58px;height:58px;border-radius:11px;font-size:32px;font-weight:800;display:grid;place-items:center;flex:none}' +
    '.name{font-weight:700;font-size:16px}' +
    '.desc{font-size:13px;margin-top:2px}' +
    '.meta{font-size:12px;color:var(--muted);margin-top:3px}' +
    '.x{margin-left:auto;align-self:flex-start;border:0;background:transparent;cursor:pointer;font-size:20px;line-height:1;color:var(--muted);padding:2px 6px;border-radius:6px}' +
    '.sec{margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}' +
    '.sh{display:flex;justify-content:space-between;align-items:baseline;font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;font-weight:700;margin-bottom:6px}' +
    '.sh small{text-transform:none;letter-spacing:0;font-weight:400}' +
    '.areas{display:flex;flex-direction:column;gap:1px}' +
    '.ar{display:grid;grid-template-columns:30px minmax(0,1fr) 72px 14px;align-items:center;gap:10px;width:100%;padding:5px 8px;border:0;border-radius:8px;background:transparent;cursor:pointer;text-align:left;font-size:13.5px}' +
    '.ar:hover,.ar[aria-expanded="true"]{background:var(--soft)}' +
    '.ar:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}' +
    '.tile{width:30px;height:24px;border-radius:6px;display:grid;place-items:center;font-weight:800;font-size:13px}' +
    '.wtag{font-size:11px;color:var(--muted);text-align:right}' +
    '.chev{color:var(--muted);font-size:13px;transition:transform .15s;text-align:center}' +
    '.ar[aria-expanded="true"] .chev{transform:rotate(90deg)}' +
    '.det{margin:2px 0 8px 48px;padding:6px 10px 8px;border-left:2px solid var(--line);font-size:12.5px}' +
    '.det .lv{font-weight:700}' +
    '.det p{margin:5px 0 0;color:var(--muted)}' +
    '.prts{display:grid;grid-template-columns:24px minmax(0,1fr);gap:4px 8px;align-items:center;margin-top:7px}' +
    '.prts .tile{width:24px;height:19px;font-size:11px;border-radius:5px}' +
    '.unused{font-size:12px;color:var(--muted);margin:8px 0 0 8px}' +
    '.inds{display:grid;grid-template-columns:1fr 1fr;gap:5px 16px;font-size:12.5px}' +
    '.ind{display:grid;grid-template-columns:16px minmax(0,1fr);gap:6px;align-items:start}' +
    '.ind b{font-weight:800}.ind.yes b{color:var(--acc)}.ind.no{color:var(--muted)}' +
    '.w.dark .ind.yes b{filter:brightness(1.6)}' +
    '@media (max-width:480px){.inds{grid-template-columns:1fr}.ar{grid-template-columns:30px minmax(0,1fr) 14px}.wtag{display:none}.det{margin-left:12px}}' +
    '@media (max-width:480px){.lbl{font-size:12px}.cell{width:19px;height:24px;font-size:11px}.cell.on{width:27px;height:32px;font-size:16px}.badge{gap:7px;padding:5px 6px 5px 9px;min-height:40px}}' +
    '.foot{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--muted)}' +
    'a{color:var(--acc);text-decoration:underline;text-underline-offset:2px}' +
    '.w.dark a{filter:brightness(1.5)}';

  class AIDisclosureLabelElement extends HTMLElement {
    static get observedAttributes() { return ['src', 'variant', 'theme', 'mode', 'placement']; }
    constructor() {
      super();
      this._root = this.attachShadow({ mode: 'open' });
      this._data = null;
      this._open = false;
      this._mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
      this._onMq = () => this.render();
      // clicking anywhere outside the label closes its card
      this._onDoc = (e) => { if (this._open && e.composedPath().indexOf(this) < 0) { this._open = false; this._dir = null; this._exp = null; this.render(); } };
    }
    set data(v) { this._data = v; this.render(); }
    get data() { return this._data; }
    connectedCallback() {
      if (this._mq && this._mq.addEventListener) this._mq.addEventListener('change', this._onMq);
      document.addEventListener('pointerdown', this._onDoc);
      this._load();
    }
    disconnectedCallback() {
      if (this._mq && this._mq.removeEventListener) this._mq.removeEventListener('change', this._onMq);
      document.removeEventListener('pointerdown', this._onDoc);
    }
    attributeChangedCallback(name) {
      if (!this.isConnected) return;
      if (name === 'src') this._load(); else this.render();
    }
    // Data comes from the src="…json" attribute, or from a <script type="application/json"> inside the element.
    _load() {
      var src = this.getAttribute('src');
      if (src) {
        fetch(src).then(r => r.json()).then(j => { this._data = j; this.render(); })
          .catch(e => { console.warn('[ai-disclosure-label] Could not load', src, e); this.render(); });
        return;
      }
      var s = this.querySelector('script[type="application/json"]');
      // the script may run before the browser has read the JSON inside the tag: try again once the page is parsed
      if (!s && !this._data && document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this._load(), { once: true });
        return;
      }
      if (s && !this._data) {
        try { this._data = JSON.parse(s.textContent); }
        catch (e) { console.warn('[ai-disclosure-label] Invalid JSON', e); }
      }
      this.render();
    }
    // An HTML attribute wins over the "display" settings saved in the JSON.
    _opt(name, def) {
      var a = this.getAttribute(name);
      var d = this._data && this._data.display && this._data.display[name];
      return a || d || def;
    }
    render() {
      var d = this._data, t = TEXT;
      var th = THEMES[this._opt('theme', 'neutral')] || THEMES.neutral;
      var variant = this._opt('variant', 'compact');
      var mode = this._opt('mode', 'auto');
      if (mode === 'auto') mode = this._mq && this._mq.matches ? 'dark' : 'light';
      var r = compute(d);
      var style = '<style>' + CSS + '</style>';
      var wrapOpen = '<div class="w ' + mode + ' ' + esc(variant) + (variant === 'full' ? '' : ' pop') + '" style="--acc:' + th.accent + '">';
      if (!r) { this._root.innerHTML = style + wrapOpen + '<span class="meta">' + t.empty + '</span></div>'; return; }

      if (d.grade && d.grade !== r.letter) console.warn('[ai-disclosure-label] "grade" (' + d.grade + ') does not match the computed grade (' + r.letter + '). Showing ' + r.letter + '.');

      var L = r.letter, gi = r.index, g = t.grades[L];
      var colorFor = function (i) { return 'background:' + th.bg[i] + ';color:' + th.fg[i]; };
      var aria = t.title + ': ' + L + ' – ' + g[0];

      // Badge
      var trigger = '';
      if (variant === 'minimal') {
        trigger = '<button class="mini" part="badge" style="' + colorFor(gi) + '" aria-expanded="false" aria-controls="card" aria-label="' + esc(aria + '. ' + t.more) + '" title="' + esc(aria) + '">' + L + '</button>';
      } else if (variant !== 'full') {
        var cells = 'ABCDE'.split('').map(function (x, i) {
          return '<span class="cell' + (i === gi ? ' on' : '') + '" style="' + colorFor(i) + '">' + x + '</span>';
        }).join('');
        trigger = '<button class="badge" part="badge" aria-expanded="false" aria-controls="card" aria-label="' + esc(aria + '. ' + t.more) + '">' +
          '<span class="lbl">' + t.title + '</span><span class="scale" aria-hidden="true">' + cells + '</span></button>';
      }

      // Detail card
      var genre = GENRES[d.genre];
      var meta = [d.title, d.publisher && d.publisher.name, genre ? t.genre + ': ' + genre[0] : ''].filter(Boolean).map(esc).join(' · ');
      var date = fmtDate(d.updated);
      if (date) meta += (meta ? ' · ' : '') + t.updated + ' ' + esc(date);

      // areas: one aligned row each (letter, name, weight); clicking one opens its details. Unused areas go in one line at the end
      var self = this, rows = '', unused = [];
      CATS.forEach(function (id) {
        if (!d.categories || !(id in d.categories)) return;
        var c = d.categories[id], name = t.cats[id][0], lv = catLevel(c);
        if (lv === null) { unused.push(name); return; }
        var w = [1, 2, 3].indexOf(+c.weight) >= 0 ? +c.weight : 2, LL = 'ABCDE'.charAt(lv), open = self._exp === id;
        var tools = c.tools && c.tools.length ? [].concat(c.tools).join(', ') : '';
        var parts = (SUBS[id] || []).filter(function (s) { return c.subs && rated(c.subs[s[0]]); });
        var tip = name + ': ' + LL + ' — ' + t.grades[LL][0] + (c.note ? '. ' + c.note : '');
        rows += '<button class="ar" data-area="' + id + '" aria-expanded="' + open + '" title="' + esc(tip) + '">' +
          '<span class="tile" style="' + colorFor(lv) + '">' + LL + '</span><span>' + esc(name) + '</span><span class="wtag">' + t.weights[w] + '</span><span class="chev" aria-hidden="true">›</span></button>';
        if (open) rows += '<div class="det"><div><span class="lv">' + LL + ' — ' + esc(t.grades[LL][0]) + '.</span> ' + esc(t.grades[LL][1]) + '</div>' +
          (parts.length ? '<div class="prts">' + parts.map(function (s) { var pl = clampL(c.subs[s[0]]); return '<span class="tile" style="' + colorFor(pl) + '">' + 'ABCDE'.charAt(pl) + '</span><span>' + esc(s[1]) + '</span>'; }).join('') + '</div>' : '') +
          (c.note ? '<p>' + esc(c.note) + '</p>' : '') + (tools ? '<p>' + t.tools + ': ' + esc(tools) + '</p>' : '') + '</div>';
      });

      var chips = '', f = d.flags || {};
      FLAGS.forEach(function (id) {
        if (!(id in f)) return;
        if (id === 'guardrails' && !f.live_generation && !f.ai_characters) return;
        var on = !!f[id], n = t.flagNames[id];
        chips += '<div class="ind ' + (on ? 'yes' : 'no') + '" title="' + esc(n[1]) + '"><b aria-hidden="true">' + (on ? '✓' : '✕') + '</b><span>' + esc(n[0]) +
          '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">: ' + (on ? t.yes : t.no) + '</span></span></div>';
      });

      var policy = safeUrl(d.policy_url);
      var wNote = genre ? ' (' + (presetWeights(d) ? t.preset : t.custom) + ')' : '';
      var card = '<div class="card" id="card" part="card" role="region" aria-label="' + esc(aria) + '"' + (variant === 'full' ? '' : ' hidden') + '>' +
        '<div class="head"><div class="big" style="' + colorFor(gi) + '" aria-hidden="true">' + L + '</div>' +
        '<div><div class="name">' + esc(g[0]) + '</div><div class="desc">' + esc(g[1]) + '</div>' + (meta ? '<div class="meta">' + meta + '</div>' : '') + '</div>' +
        (variant === 'full' ? '' : '<button class="x" aria-label="' + t.close + '">×</button>') + '</div>' +
        (rows || unused.length ? '<div class="sec"><div class="sh"><span>' + t.byCat + '</span><span>' + t.weight + ' <small>' + esc(wNote) + '</small></span></div>' +
          (rows ? '<div class="hint">' + t.tap + '</div><div class="areas">' + rows + '</div>' : '') +
          (unused.length ? '<div class="unused">' + t.na + ': ' + unused.map(esc).join(' · ') + '</div>' : '') + '</div>' : '') +
        (chips ? '<div class="sec"><div class="sh"><span>' + t.flags + '</span></div><div class="inds">' + chips + '</div></div>' : '') +
        '<div class="sec foot"><span>' + (policy ? '<a href="' + esc(policy) + '" target="_blank" rel="noopener">' + t.how + '</a>' : '') + '</span>' +
        '<span>AI Disclosure Label v' + VERSION + '</span></div></div>';

      this._root.innerHTML = style + wrapOpen + trigger + card + '</div>';

      // Open / close: the card opens where there is more room (above or below the badge, towards the screen's center)
      var btn = this._root.querySelector('.badge, .mini'), cardEl = this._root.getElementById('card'), wEl = this._root.querySelector('.w');
      // where the card opens: below the badge if it fits, otherwise above (and it stays on that side while open)
      var place = function () {
        var rc = self.getBoundingClientRect(), pl = self._opt('placement', 'auto');
        if (!self._dir) {
          var h = cardEl.offsetHeight, below = window.innerHeight - rc.bottom - 12, above = rc.top - 12;
          self._dir = pl === 'above' ? 'up' : pl === 'below' ? 'down' : (h <= below || below >= above ? 'down' : 'up');
          self._side = rc.left + rc.width / 2 > window.innerWidth / 2 ? 'r' : 'l';
        }
        wEl.classList.toggle('up', self._dir === 'up'); wEl.classList.toggle('down', self._dir === 'down');
        wEl.classList.toggle('r', self._side === 'r'); wEl.classList.toggle('l', self._side === 'l');
      };
      var setOpen = function (open, focusBack) {
        self._open = open;
        if (!btn) return;
        if (!open) { self._dir = null; self._exp = null; }
        cardEl.hidden = !open;
        if (open) place();
        btn.setAttribute('aria-expanded', String(open));
        if (!open && focusBack) btn.focus();
      };
      this._root.querySelectorAll('.ar').forEach(function (a) {
        a.addEventListener('click', function () { var id = a.dataset.area; self._exp = self._exp === id ? null : id; self.render();
          var again = self._root.querySelector('.ar[data-area="' + id + '"]'); if (again) again.focus(); });
      });
      if (btn) {
        btn.addEventListener('click', function () { setOpen(!self._open); });
        var x = this._root.querySelector('.x');
        if (x) x.addEventListener('click', function () { setOpen(false, true); });
        wEl.addEventListener('keydown', function (e) { if (e.key === 'Escape' && self._open) setOpen(false, true); });
        setOpen(this._open);
      }
    }
  }

  customElements.define('ai-disclosure-label', AIDisclosureLabelElement);
  window.AIDisclosureLabel = { VERSION: VERSION, CATS: CATS, SUBS: SUBS, GENRES: GENRES, FLAGS: FLAGS, THEMES: THEMES, TEXT: TEXT, compute: compute, catLevel: catLevel, presetWeights: presetWeights };
})();
