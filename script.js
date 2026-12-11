/* Statistical Algorithms for Neural Dynamics Lab site: small progressive enhancements. No dependencies. */
(function () {
  'use strict';

  // --- mobile nav -----------------------------------------------------
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.nav-toggle');
    if (btn) {
      var nav = document.querySelector('.nav');
      if (nav) {
        nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
      }
      return;
    }
    if (!e.target.closest('.site-head')) closeNav(false);
  });
  var closeNav = function (focusToggle) {
    var open = document.querySelector('.nav.open');
    if (!open) return;
    open.classList.remove('open');
    var btn = document.querySelector('.nav-toggle');
    if (btn) { btn.setAttribute('aria-expanded', 'false'); if (focusToggle) btn.focus(); }
  };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav(true);
  });

  // --- visitor counts (GoatCounter: no cookies, no personal data) -------
  // Counts only on the live site, not when a page is opened from disk.
  var GOATCOUNTER = 'sandlab';   // the site code registered at goatcounter.com
  if (GOATCOUNTER && location.protocol === 'https:') {
    var gc = document.createElement('script');
    gc.async = true;
    gc.src = 'https://gc.zgo.at/count.js';
    gc.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER + '.goatcounter.com/count');
    document.head.appendChild(gc);
  }

  // --- mark the current page in the nav -------------------------------
  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (here.indexOf('.') < 0) here += '.html';  // hosts that drop .html (/research)
  document.querySelectorAll('.nav a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').toLowerCase();
    if (href === here) { a.classList.add('active'); a.setAttribute('aria-current', 'page'); }
  });

  // --- publication filtering ------------------------------------------
  var filters = document.querySelector('.filters');
  if (filters) {
    var pubs = Array.prototype.slice.call(document.querySelectorAll('#selected-pubs .pub'));
    var count = document.getElementById('pub-count');
    if (count) count.setAttribute('aria-live', 'polite');
    var buttons = Array.prototype.slice.call(filters.querySelectorAll('button[data-filter]'));
    buttons.forEach(function (x) {
      x.setAttribute('type', 'button');
      x.setAttribute('aria-pressed', x.classList.contains('on') ? 'true' : 'false');
    });

    function apply(key) {
      var shown = 0;
      pubs.forEach(function (p) {
        var topics = (p.dataset.topic || '').split(/\s+/);
        var match = key === 'all' || topics.indexOf(key) !== -1;
        p.classList.toggle('hide', !match);
        if (match) shown++;
      });
      if (count) {
        count.textContent = shown + (shown === 1 ? ' publication' : ' publications');
      }
    }

    filters.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-filter]');
      if (!b) return;
      buttons.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      apply(b.dataset.filter);
    });

    apply('all');
  }

  // --- photos ------------------------------------------------------------
  // Any element with data-photo gets a picture. data-photo can list several
  // sources separated by spaces; they are tried in order, e.g.
  //   data-photo="photos/jane-doe.jpg https://www.crm.cat/.../Jane.png"
  // If none loads, the initials already inside the element stay visible.
  // The person's name is always printed next to the photo, so the photo and the
  // initials are hidden from screen readers rather than read out a second time.
  document.querySelectorAll('[data-photo]').forEach(function (box) {
    var srcs = (box.getAttribute('data-photo') || '').split(/\s+/).filter(Boolean);
    var alt = '';
    box.setAttribute('aria-hidden', 'true');
    var tryNext = function () {
      var src = srcs.shift();
      if (!src) return;
      var img = new Image();
      img.alt = alt;
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.onload = function () { box.appendChild(img); box.classList.add('has-photo'); };
      img.onerror = tryNext;
      img.src = src;
    };
    tryNext();
  });

  // --- publications, fetched automatically ------------------------------
  // Source: OpenAlex (https://openalex.org): free, open, no API key, allows
  // browser requests. Every <ul data-pubs data-orcid="…"> on a page is filled
  // with that person's most recent papers. Results are cached in the visitor's
  // browser for 12 hours.
  //
  //   data-orcid   the person's ORCID (required to fetch anything)
  //   data-count   how many papers to show (default 5)
  //   data-scholar Google Scholar link used in the status line and on failure
  //   data-status  id of the element that shows "updated…" / error text
  //   data-short   how to print the person's own name, e.g. "Vidaurre D"
  var MAX_AGE = 12 * 60 * 60 * 1000;

  // "Nick Yao Larsen" -> "Larsen NY"; also handles "Larsen, Nick Yao"
  var shortName = function (full) {
    full = String(full || '');
    var comma = full.indexOf(',');
    if (comma > 0) full = full.slice(comma + 1) + ' ' + full.slice(0, comma);
    var parts = full.replace(/\./g, ' ').trim().split(/\s+/);
    if (parts.length < 2) return parts[0] || '';
    var last = parts.pop();
    // keep particles with the surname: "Mats W.J. van Es" -> "van Es MWJ"
    while (parts.length > 1 && /^(van|von|de|der|den|del|della|di|da|du|la|le|dos|das|ten|ter)$/i.test(parts[parts.length - 1])) {
      last = parts.pop() + ' ' + last;
    }
    return last + ' ' + parts.map(function (p) {
      // "RL" in "Janus RL Kobbersmed" is already initials
      return /^[A-Z]{2,3}$/.test(p) ? p : p.charAt(0).toUpperCase();
    }).join('');
  };
  var stripTags = function (s) {
    var d = document.createElement('div'); d.innerHTML = s || ''; return (d.textContent || '').trim();
  };
  var normTitle = function (s) { return stripTags(s).toLowerCase().replace(/[^a-z0-9]+/g, ''); };
  var words = function (s) {
    var set = {};
    s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .split(/[^a-z0-9]+/).forEach(function (w) { if (w) set[w] = 1; });
    return set;
  };
  // Share of words two titles have in common (0..1)
  var overlap = function (a, b) {
    var A = words(a), B = words(b), na = 0, nb = 0, both = 0, k;
    for (k in A) { na++; if (B[k]) both++; }
    for (k in B) nb++;
    return na + nb ? (2 * both) / (na + nb) : 0;
  };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  var link = function (text, href) { var a = el('a', null, text); a.href = href; return a; };
  var stamp = function (t) {
    try { return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch (e) { return ''; }
  };

  // Keep only what we need, drop corrections, and collapse a preprint and its
  // published version into one entry (the published one wins).
  var simplify = function (results, orcid, short) {
    var byTitle = {};
    var order = [];
    results.forEach(function (w) {
      var title = stripTags(w.title);
      if (!title || /^(author )?(correction|erratum|corrigendum|retraction)\b/i.test(title)) return;
      var loc = w.primary_location || {};
      var src = loc.source || {};
      // "bioRxiv (Cold Spring Harbor Laboratory)" -> "bioRxiv"
      var venue = (src.display_name || '').replace(/\s*\([^)]*\)\s*$/, '');
      if (!venue && /arxiv/i.test(loc.landing_page_url || '')) venue = 'arXiv';
      if (!venue && /biorxiv/i.test(loc.landing_page_url || '')) venue = 'bioRxiv';
      var authors = (w.authorships || []).map(function (a) {
        var au = a.author || {};
        var me = (au.orcid || '').indexOf(orcid) !== -1;
        return { n: me && short ? short : shortName(au.display_name), me: me };
      });
      var item = {
        title: title,
        year: w.publication_year || (w.publication_date || '').slice(0, 4),
        venue: venue,
        preprint: w.type === 'preprint',
        url: w.doi || loc.landing_page_url || w.id,
        doi: (w.doi || '').replace(/^https?:\/\/doi\.org\//, ''),
        authors: authors
      };
      var key = normTitle(title);
      var prev = byTitle[key];
      if (!prev) { byTitle[key] = item; order.push(key); }
      else if (prev.preprint && !item.preprint) { byTitle[key] = item; }
    });
    var items = order.map(function (k) { return byTitle[k]; });

    // A preprint often gets a reworded title once published. Drop a preprint
    // when a published paper has the same first author and a very similar title.
    var first = function (p) { return p.authors.length ? p.authors[0].n : ''; };
    return items.filter(function (p) {
      if (!p.preprint) return true;
      return !items.some(function (q) {
        return !q.preprint && first(q) && first(q) === first(p) && overlap(p.title, q.title) >= 0.5;
      });
    });
  };

  var loadPubs = function (list) {
    var orcid = (list.dataset.orcid || '').trim();
    var want = parseInt(list.dataset.count, 10) || 5;
    var scholar = list.dataset.scholar || '';
    var short = list.dataset.short || '';
    var status = list.dataset.status ? document.getElementById(list.dataset.status) : null;
    var CACHE_KEY = 'pubs:' + orcid;

    var say = function (parts) {
      if (!status) return;
      status.innerHTML = '';
      parts.forEach(function (p) { if (p) status.appendChild(typeof p === 'string' ? document.createTextNode(p) : p); });
    };
    var scholarLink = function (text) { return scholar ? link(text, scholar) : null; };

    var render = function (items, when) {
      list.innerHTML = '';
      // no papers (or no ORCID): hide the whole "Recent papers" block on a profile page
      var block = list.closest('[data-pubs-block]') || list.closest('.side');
      if (block) block.hidden = !items.length;
      if (!items.length) {
        say(['No papers listed yet.', scholar ? ' See ' : '', scholarLink('Google Scholar'), scholar ? '.' : '']);
        return;
      }
      items.slice(0, want).forEach(function (p) {
        var li = el('li', 'pub');
        li.appendChild(el('div', 'yr', String(p.year || '')));
        var body = el('div');
        body.appendChild(el('h3', 'ti', p.title));

        var au = el('p', 'au');
        var shown = p.authors.length > 8 ? p.authors.slice(0, 6) : p.authors;
        var meIn = shown.some(function (a) { return a.me; });
        shown.forEach(function (a, i) {
          if (i) au.appendChild(document.createTextNode(', '));
          au.appendChild(a.me ? el('b', null, a.n) : document.createTextNode(a.n));
        });
        if (shown.length < p.authors.length) {
          var me = p.authors.filter(function (a) { return a.me; })[0];
          au.appendChild(document.createTextNode(meIn || !me ? ', et al.' : ', … '));
          if (!meIn && me) au.appendChild(el('b', null, me.n));
        }
        body.appendChild(au);

        var jr = el('p', 'jr', p.venue || '');
        if (p.preprint) jr.appendChild(el('span', 'pub-tag', 'Preprint'));
        body.appendChild(jr);

        var lk = el('p', 'lk');
        lk.appendChild(link(p.doi ? 'doi:' + p.doi : 'Link', p.url));
        body.appendChild(lk);

        li.appendChild(body);
        list.appendChild(li);
      });
      say(['Updated automatically from ', link('OpenAlex', 'https://openalex.org/authors/orcid:' + orcid),
           when ? ' · checked ' + when + '.' : '.',
           scholar ? ' ' : '', scholarLink('All papers on Google Scholar')]);
    };

    var fail = function () {
      say(["The papers could not be loaded.", scholar ? ' The full list is on ' : '', scholarLink('Google Scholar'),
           scholar ? '.' : '']);
    };

    if (!orcid) { render([], ''); return; }

    var api = 'https://api.openalex.org/works' +
      '?filter=author.orcid:' + orcid +
      ',is_paratext:false,type:article|review|preprint|book-chapter' +
      '&sort=publication_date:desc&per-page=40' +
      '&select=id,doi,title,publication_date,publication_year,type,primary_location,authorships';

    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) {}
    if (cached && cached.items) render(cached.items, stamp(cached.t));

    if (!cached || !cached.items || Date.now() - cached.t > MAX_AGE) {
      fetch(api)
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (data) {
          var items = simplify(data.results || [], orcid, short);
          try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), items: items })); } catch (e) {}
          render(items, stamp(Date.now()));
        })
        .catch(function () { if (!(cached && cached.items)) fail(); });
    }
  };

  document.querySelectorAll('ul[data-pubs]').forEach(loadPubs);

  // --- home page animation: time series grouped into states ------------
  // A canvas that replaces the static SVG in <figure data-hero-anim>:
  //   1. multichannel time series are "recorded" (swept in from the left),
  //   2. a state sequence is inferred and coloured in,
  //   3. each segment collapses into its state's row (the static picture).
  // It loops, alternating MEG/EEG (fast oscillations, short visits) and fMRI
  // (slow BOLD-like signals, long visits), holding each finished picture for a
  // few seconds. The button under the figure (or a click on it) pauses and resumes.
  // Set PLAY_ONCE = true to play a single run and offer a replay button instead.
  // ~30 fps, nothing drawn while off-screen or in a hidden tab. Visitors who ask
  // for reduced motion keep the static SVG. Colours come from the --anim-* and
  // --state-* variables on .sequence in style.css.
  (function heroAnimation() {
    var fig = document.querySelector('[data-hero-anim]');
    if (!fig || !window.requestAnimationFrame) return;
    var svg = fig.querySelector('svg');
    var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    if (mq && mq.matches) return;

    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;
    canvas.className = 'hero-canvas';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Animation: simulated MEG/EEG or fMRI time series are segmented into five recurring brain states, then grouped by state over time.');
    fig.insertBefore(canvas, svg || fig.firstChild);
    if (svg) svg.style.display = 'none';
    var control = fig.querySelector('.anim-control');
    if (control) control.hidden = false;

    // drawing space: the hero panel, same coordinates as the static SVG
    var W = 600, H = 392, X0 = 66, X1 = 594, TOP = 8, BOT = 328;
    var LANES = [8, 78, 149, 219, 290], LANE_H = 38, K = 5, N = 240;
    var AXIS = 350, PLAY_ONCE = false;
    var DX = (X1 - X0) / (N - 1);
    var MODS = [
      { name: 'MEG / EEG', fast: true,  seg: [12, 30],  ch: ['Fz', 'Cz', 'Pz', 'Oz', 'F3', 'F4', 'T7', 'T8'] },
      { name: 'fMRI',      fast: false, seg: [27, 52], ch: ['V1', 'M1', 'PCC', 'mPFC', 'IPL', 'Insula'] }
    ];
    // seconds per phase: record, infer, group, hold, fade out
    var T = { rec: 3.2, inf: 2.4, grp: 2.0, hold: 3.5, out: 0.7 };
    var LOOP = T.rec + T.inf + T.grp + T.hold + T.out;

    var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
    var ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    var lerp = function (a, b, t) { return a + (b - a) * t; };
    var rng = function (seed) {   // mulberry32
      return function () {
        seed |= 0; seed = seed + 0x6D2B79F5 | 0;
        var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    };

    var colors = {};
    var readColors = function () {
      var cs = getComputedStyle(fig);
      var get = function (name, fb) { return (cs.getPropertyValue(name) || '').trim() || fb; };
      colors.ink = get('--anim-ink', '#151917');
      colors.accent = get('--anim-accent', colors.ink);
      colors.state = [
        get('--state-1', '#151917'), get('--state-2', '#5d6662'), get('--state-3', '#e0512a'),
        get('--state-4', '#98a09c'), get('--state-5', '#c3c8c5')
      ];
    };

    // one run of simulated data: a state sequence plus channels that change
    // character whenever the state changes
    var build = function (mod, seed) {
      var r = rng(seed), segs = [], t = 0, prev = -1, k, i, c;
      while (t < N) {
        var len = mod.seg[0] + Math.floor(r() * (mod.seg[1] - mod.seg[0] + 1));
        do { k = Math.floor(r() * K); } while (k === prev);
        var end = Math.min(N, t + len);
        if (N - end < mod.seg[0] * 0.6) end = N;
        segs.push({ a: t, b: end, k: k });
        prev = k; t = end;
      }
      var state = new Array(N);
      segs.forEach(function (s) { for (i = s.a; i < s.b; i++) state[i] = s.k; });

      var chans = [];
      for (c = 0; c < mod.ch.length; c++) {
        var amp = [], frq = [], lvl = [];
        for (k = 0; k < K; k++) { amp.push(0.2 + 0.8 * r()); frq.push(0.05 + 0.2 * r()); lvl.push(r() * 2 - 1); }
        var y = new Float32Array(N), ph = r() * 6.283, noise = 0, slow = lvl[state[0]], m = 1e-6;
        for (i = 0; i < N; i++) {
          var s = state[i];
          if (mod.fast) {
            noise = 0.7 * noise + 0.3 * (r() * 2 - 1);
            ph += 6.283 * frq[s];
            y[i] = amp[s] * (Math.sin(ph) + 0.35 * Math.sin(2.7 * ph + c)) + 0.3 * noise;
          } else {
            noise = 0.93 * noise + 0.07 * (r() * 2 - 1);
            slow += 0.075 * (lvl[s] - slow);          // sluggish, haemodynamic-like
            y[i] = slow + 0.6 * noise;
          }
          if (Math.abs(y[i]) > m) m = Math.abs(y[i]);
        }
        for (i = 0; i < N; i++) y[i] /= m;
        chans.push(y);
      }
      return { mod: mod, segs: segs, chans: chans };
    };

    var cssW = 0, scale = 1, lastKey = null;
    var resize = function () {
      var w = canvas.clientWidth || fig.clientWidth;
      if (!w || w === cssW) return;
      cssW = w; scale = w / W;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(w * H / W * dpr);
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      lastKey = null;
    };

    // trace c of `run` for samples a..b, squeezed into the box [top, top+h]
    var tracePath = function (run, c, a, b, top, h) {
      var C = run.chans.length, y = run.chans[c];
      var base = top + (c + 0.5) * h / C, A = 0.46 * h / C;
      ctx.beginPath();
      for (var i = a; i <= b; i++) {
        var px = X0 + i * DX, py = base - y[i] * A;
        if (i === a) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    };
    var rrect = function (x, y, w, h, r) {
      ctx.beginPath();
      if (r > 0.1 && ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
      ctx.fill();
    };
    var segX = function (s) { return [X0 + s.a * DX, s.b >= N ? X1 : X0 + s.b * DX]; };
    var text = function (str, x, y, align, alpha, color) {
      ctx.globalAlpha = alpha; ctx.fillStyle = color || colors.ink;
      ctx.textAlign = align; ctx.fillText(str, x, y);
    };

    var run, runIndex = 0, el = 0;
    var next = function () {
      run = build(MODS[runIndex % MODS.length], 1234 + runIndex * 7919);
      runIndex++; el = 0;
    };

    var draw = function () {
      var pRec = clamp(el / T.rec);
      var pInf = clamp((el - T.rec) / T.inf);
      var pGrp = clamp((el - T.rec - T.inf) / T.grp);
      var pHold = clamp((el - T.rec - T.inf - T.grp) / T.hold);
      var pOut = clamp((el - LOOP + T.out) / T.out);
      var G = clamp(el / 0.35) * (1 - pOut);

      // the picture is still during most of the hold: skip identical frames
      var key = (pGrp >= 1 && pHold > 0.25 && pOut === 0) ? 'hold' + runIndex + cssW : null;
      if (key && key === lastKey) return;
      lastKey = key;

      var C = run.chans.length, segs = run.segs, i, c, s, x;
      ctx.clearRect(0, 0, W, H);
      // labels never render smaller than 10 screen pixels, even on phones
      ctx.font = '500 ' + Math.max(12, 11 / scale) + 'px Archivo, "Helvetica Neue", Arial, sans-serif';
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';

      // time axis
      ctx.strokeStyle = colors.ink; ctx.lineWidth = 1; ctx.globalAlpha = 0.3 * G;
      ctx.beginPath(); ctx.moveTo(X0, AXIS); ctx.lineTo(X1, AXIS);
      for (i = 0; i < 7; i++) { x = X0 + i * 88; ctx.moveTo(x, AXIS); ctx.lineTo(x, AXIS + 5); }
      ctx.stroke();
      text(run.mod.name, 0, AXIS + 24, 'left', 0.9 * G, colors.accent);
      var stage = pRec < 1 ? 'recording' : pInf < 1 ? 'inferring states' : pGrp < 1 ? 'grouping by state' : 'state sequence';
      text(stage + '  \u00b7  time', X1, AXIS + 24, 'right', 0.85 * G);

      // channel names fade out as the traces collapse; state names fade in
      var chA = 0.8 * (1 - clamp(pGrp * 2)) * G;
      if (chA > 0.01) {
        // on narrow phones the longest names (Insula, mPFC) would run off the
        // left edge: shrink them just enough to fit the margin
        var room = X0 - 6, wide = 0, font = ctx.font;
        for (c = 0; c < C; c++) wide = Math.max(wide, ctx.measureText(run.mod.ch[c]).width);
        if (wide > room) ctx.font = font.replace(/[\d.]+px/, function (px) { return parseFloat(px) * room / wide + 'px'; });
        for (c = 0; c < C; c++) text(run.mod.ch[c], wide > room ? room : X0 - 10, TOP + (c + 0.5) * (BOT - TOP) / C + 3.5, 'right', chA);
        ctx.font = font;
      }
      var stA = ease(clamp(pGrp * 1.6 - 0.6)) * G;
      if (stA > 0.01) {
        for (i = 0; i < K; i++) text((scale < 0.8 ? 'S' : 'State ') + (i + 1), 0, LANES[i] + LANE_H / 2 + 4, 'left', 0.9 * stA);
        ctx.globalAlpha = 0.12 * stA; ctx.strokeStyle = colors.ink; ctx.lineWidth = 1;
        ctx.beginPath();
        for (i = 0; i < K; i++) { ctx.moveTo(X0, LANES[i]); ctx.lineTo(X1, LANES[i]); }
        ctx.stroke();
      }

      if (pGrp === 0) {
        // phases 1-2: raw traces, then states coloured in behind a sweep
        var rx = X0 + pRec * (X1 - X0);
        var ix = X0 + ease(pInf) * (X1 - X0);
        ctx.save(); ctx.beginPath(); ctx.rect(ix - 0.5, 0, rx - ix + 1, H); ctx.clip();
        ctx.strokeStyle = colors.ink; ctx.lineWidth = 0.9; ctx.globalAlpha = 0.55 * G;
        for (c = 0; c < C; c++) tracePath(run, c, 0, N - 1, TOP, BOT - TOP);
        ctx.restore();
        if (pInf > 0) {
          ctx.save(); ctx.beginPath(); ctx.rect(X0 - 1, 0, ix - X0 + 1, H); ctx.clip();
          for (i = 0; i < segs.length; i++) {
            s = segs[i]; var sx = segX(s);
            if (sx[0] > ix) break;
            ctx.fillStyle = ctx.strokeStyle = colors.state[s.k];
            ctx.globalAlpha = 0.13 * G; ctx.fillRect(sx[0], TOP, sx[1] - sx[0], BOT - TOP);
            ctx.globalAlpha = 0.9 * G; ctx.lineWidth = 1;
            for (c = 0; c < C; c++) tracePath(run, c, s.a, Math.min(s.b, N - 1), TOP, BOT - TOP);
          }
          ctx.restore();
        }
        var cx = pRec < 1 ? rx : pInf > 0 && pInf < 1 ? ix : null;
        if (cx !== null) {
          ctx.globalAlpha = 0.45 * G; ctx.strokeStyle = colors.accent; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(cx, TOP - 4); ctx.lineTo(cx, BOT + 4); ctx.stroke();
        }
      } else {
        // phase 3+: every segment collapses into its state's row, left to right
        var M = segs.length, d = M > 1 ? 0.45 / (M - 1) : 0;
        for (i = 0; i < M; i++) {
          s = segs[i];
          var e = ease(clamp((pGrp - i * d) / (1 - (M - 1) * d)));
          var bx = segX(s), top = lerp(TOP, LANES[s.k], e), h = lerp(BOT - TOP, LANE_H, e);
          ctx.fillStyle = ctx.strokeStyle = colors.state[s.k];
          ctx.globalAlpha = lerp(0.13, 1, e) * G;
          rrect(bx[0] + 0.6 * e, top, bx[1] - bx[0] - 1.2 * e, h, 0);
          if (e < 1) {
            ctx.globalAlpha = 0.9 * (1 - e) * G; ctx.lineWidth = lerp(1, 0.5, e);
            for (c = 0; c < C; c++) tracePath(run, c, s.a, Math.min(s.b, N - 1), top, h);
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    // --- loop control ---
    var visible = true, paused = false, done = false, raf = 0, lastT = 0, lastDraw = 0;
    var END = T.rec + T.inf + T.grp + 0.4;     // where a single play stops
    var running = function () { return visible && !paused && !done && !document.hidden; };
    var frame = function (now) {
      raf = 0;
      if (!running()) return;
      raf = requestAnimationFrame(frame);
      if (now - lastDraw < 31) return;          // ~30 fps is plenty
      var dt = lastT ? Math.min((now - lastT) / 1000, 0.1) : 0;
      lastT = now; lastDraw = now;
      el += dt;
      if (PLAY_ONCE && el >= END) {
        el = END; draw(); done = true;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        label();
        return;
      }
      if (el >= LOOP) next();
      draw();
    };
    // the button under the figure says what pressing it will do
    var label = function () {
      if (!control) return;
      control.textContent = done ? 'Replay with ' + MODS[runIndex % MODS.length].name.replace(' / ', '/')
        : paused ? 'Play' : 'Pause';
    };
    var kick = function () {
      if (running() && !raf) { lastT = 0; raf = requestAnimationFrame(frame); }
    };

    readColors(); next(); resize(); draw(); label(); setTimeout(kick, 450);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting; kick();
      }).observe(canvas);
    }
    document.addEventListener('visibilitychange', kick);
    if ('ResizeObserver' in window) new ResizeObserver(function () { resize(); draw(); }).observe(fig);
    else window.addEventListener('resize', function () { resize(); draw(); });
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
    if (dark && dark.addEventListener) dark.addEventListener('change', function () { readColors(); lastKey = null; draw(); });

    var toggle = function () {
      if (done) {                    // finished: replay with the other modality
        done = false; paused = false; next();
      } else {
        paused = !paused;
      }
      label(); kick();
    };
    canvas.addEventListener('click', toggle);
    if (control) control.addEventListener('click', toggle);
    if (mq && mq.addEventListener) mq.addEventListener('change', function () {
      if (mq.matches && !paused && !done) toggle();
    });
  })();
})();
