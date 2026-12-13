/* ==========================================================================
   Portal de Poá Open Mall — interações
   Zero dependências. Tudo degrada bem se o JS falhar.
   ========================================================================== */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------------------------------------------------------------
     1. Preloader + entrada do hero
     --------------------------------------------------------------- */
  function bootHero() {
    var pre = $('#preloader');
    document.body.classList.add('is-ready');
    if (!pre) return;
    pre.classList.add('is-done');
    window.setTimeout(function () { pre.remove(); }, 800);
  }

  window.addEventListener('load', function () {
    window.setTimeout(bootHero, reduced ? 0 : 450);
  });
  // rede de segurança: se o load demorar demais, libera a tela assim mesmo
  window.setTimeout(bootHero, 3500);

  /* ---------------------------------------------------------------
     2. Reveal no scroll
     --------------------------------------------------------------- */
  var revealables = $$('.reveal');
  revealables.forEach(function (el) {
    var d = el.getAttribute('data-delay');
    if (d) el.style.setProperty('--d', d + 'ms');
  });

  if ('IntersectionObserver' in window && !reduced) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        revealIO.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });

    revealables.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------------------------------------------------------
     3. Header + barra de progresso + link ativo
     --------------------------------------------------------------- */
  var header   = $('#header');
  var progress = $('#scrollProgress');
  var navLinks = $$('.nav__link');
  var sections = navLinks
    .map(function (a) { return a.hash ? $(a.hash) : null; })
    .filter(Boolean);

  var ticking = false;

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;

    if (header) header.classList.toggle('is-stuck', y > 40);

    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1).toFixed(4) : 0) + ')';
    }

    // seção ativa no menu
    var current = null;
    sections.forEach(function (sec) {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.38) current = sec.id;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('is-current', current !== null && a.hash === '#' + current);
    });

    // parallax leve
    if (!reduced) {
      $$('[data-parallax]').forEach(function (el) {
        var rate = parseFloat(el.getAttribute('data-parallax')) || 0.2;
        el.style.transform = 'translate3d(0,' + (y * rate).toFixed(1) + 'px,0)';
      });
    }

    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();

  /* ---------------------------------------------------------------
     4. Menu mobile
     --------------------------------------------------------------- */
  var burger = $('#burger');
  var nav    = $('#nav');

  function closeMenu() {
    if (!nav || !burger) return;
    nav.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menu');
    document.body.classList.remove('is-locked');
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.classList.toggle('is-locked', open);
    });

    $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------------------------------------------------------------
     5. Contadores do hero
     --------------------------------------------------------------- */
  function runCounter(el) {
    var to    = parseInt(el.getAttribute('data-to'), 10) || 0;
    var plain = el.hasAttribute('data-plain'); // anos não levam separador
    var dur   = 1500;
    var start = null;

    if (reduced) { el.textContent = to; return; }

    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(to * eased);
      el.textContent = plain ? String(val) : val.toLocaleString('pt-BR');
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  var counters = $$('.count');
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var countIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          runCounter(e.target);
          countIO.unobserve(e.target);
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { countIO.observe(el); });
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ---------------------------------------------------------------
     6. Linha do tempo — traço que preenche conforme o scroll
     --------------------------------------------------------------- */
  var timeline = $('#timeline');

  if (timeline && !reduced) {
    var fillTimeline = function () {
      var r = timeline.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = (vh * 0.6 - r.top) / r.height;
      timeline.style.setProperty('--tl-fill', Math.max(0, Math.min(p, 1)).toFixed(3));
    };
    window.addEventListener('scroll', fillTimeline, { passive: true });
    window.addEventListener('resize', fillTimeline);
    fillTimeline();

    if ('IntersectionObserver' in window) {
      var tlIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          e.target.classList.toggle('is-in', e.isIntersecting);
        });
      }, { rootMargin: '-35% 0px -45% 0px' });
      $$('.tl', timeline).forEach(function (el) { tlIO.observe(el); });
    }
  }

  /* ---------------------------------------------------------------
     7. Filtro das novidades
     --------------------------------------------------------------- */
  var filters = $$('.filter');
  var cards   = $$('.news-card');

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');

      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });

      cards.forEach(function (card, i) {
        var show = cat === 'todos' || card.getAttribute('data-cat') === cat;
        card.classList.toggle('is-hidden', !show);
        if (show && !reduced) {
          card.classList.remove('is-in');
          card.style.setProperty('--d', (i * 60) + 'ms');
          // força reflow para reiniciar a transição
          void card.offsetWidth;
          card.classList.add('is-in');
        }
      });
    });
  });

  /* ---------------------------------------------------------------
     8. Tilt nos cards (só em ponteiro fino)
     --------------------------------------------------------------- */
  if (!reduced && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    $$('.tilt').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width  - 0.5;
        var y = (e.clientY - r.top)  / r.height - 0.5;
        el.style.transform =
          'perspective(900px) rotateX(' + (-y * 4).toFixed(2) + 'deg) rotateY(' +
          (x * 4).toFixed(2) + 'deg) translateY(-6px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });

    /* botões magnéticos */
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2)  * 0.22;
        var y = (e.clientY - r.top  - r.height / 2) * 0.3;
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------------------------------------------------------------
     9. Formulário "Quero ser lojista"
     --------------------------------------------------------------- */
  var form = $('#lojistaForm');

  if (form) {
    var phone = $('#telefone');
    if (phone) {
      phone.addEventListener('input', function () {
        var v = phone.value.replace(/\D/g, '').slice(0, 11);
        var out = v;
        if (v.length > 6) {
          out = '(' + v.slice(0, 2) + ') ' + v.slice(2, v.length - 4) + '-' + v.slice(-4);
        } else if (v.length > 2) {
          out = '(' + v.slice(0, 2) + ') ' + v.slice(2);
        } else if (v.length) {
          out = '(' + v;
        }
        phone.value = out;
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var ok = true;
      $$('[required]', form).forEach(function (f) {
        var valid = f.checkValidity() && String(f.value).trim() !== '';
        f.classList.toggle('is-invalid', !valid);
        if (!valid && ok) { f.focus(); ok = false; }
      });
      if (!ok) return;

      /* TODO: trocar pelo endpoint real (Formspree, API própria, etc.)
         fetch('/api/lojista', { method:'POST', body: new FormData(form) }) */

      var msg = $('#formOk');
      if (msg) msg.hidden = false;
      form.reset();
      $$('.is-invalid', form).forEach(function (f) { f.classList.remove('is-invalid'); });
    });
  }

  /* ---------------------------------------------------------------
     10. Ano no rodapé
     --------------------------------------------------------------- */
  var ano = $('#ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------------
     12. Carrossel "O Open Mall hoje"
         Rolagem nativa (scroll-snap). Setas e bolinhas movem um slide;
         avança sozinho a cada 6s até a pessoa interagir, e nunca com
         prefers-reduced-motion ou com a aba escondida.
     --------------------------------------------------------------- */
  $$('.carousel').forEach(function (car) {
    var track  = $('.carousel__track', car);
    var slides = $$('.slide', track);
    var dotsEl = $('.carousel__dots', car);
    if (!track || slides.length < 2) return;

    // posições alcançáveis: com 2,6 slides na tela, os últimos não viram
    // "primeiro"; a última parada é o fim da faixa. Uma bolinha por parada.
    var paradas = [];
    var dots = [];
    var medir = function () {
      var max = track.scrollWidth - track.clientWidth;
      paradas = slides.map(function (s) { return s.offsetLeft - slides[0].offsetLeft; })
        .filter(function (o) { return o < max - 4; });
      paradas.push(max);
      if (dotsEl) {
        dotsEl.innerHTML = '';
        dots = paradas.map(function (o, i) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', 'Posição ' + (i + 1) + ' de ' + paradas.length);
          b.addEventListener('click', function () { parar(); ir(i); });
          dotsEl.appendChild(b);
          return b;
        });
      }
    };
    var atual = function () {
      var x = track.scrollLeft, best = 0, d = Infinity;
      paradas.forEach(function (o, i) { var dd = Math.abs(o - x); if (dd < d) { d = dd; best = i; } });
      return best;
    };
    var fim = function () { return track.scrollLeft >= paradas[paradas.length - 1] - 4; };
    var ir = function (i) {
      i = Math.max(0, Math.min(paradas.length - 1, i));
      track.scrollTo({ left: paradas[i], behavior: reduced ? 'auto' : 'smooth' });
    };
    medir();

    var prev = $('[data-dir="-1"]', car), next = $('[data-dir="1"]', car);
    var sync = function () {
      var i = atual();
      dots.forEach(function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      if (prev) prev.disabled = track.scrollLeft < 4;
      if (next) next.disabled = fim();
    };
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { medir(); sync(); }, 150); });
    var t; track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(sync, 80); }, { passive: true });
    $$('.carousel__btn[data-dir]', car).forEach(function (b) {
      b.addEventListener('click', function () { parar(); ir(atual() + (+b.getAttribute('data-dir'))); });
    });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); parar(); ir(atual() + (e.key === 'ArrowRight' ? 1 : -1)); }
    });

    // Troca automática a cada 6s. Interação (toque, arrasto, setas) só adia
    // por 10s; passar o mouse ou focar pausa; o botão ❚❚ pausa de vez.
    // Com prefers-reduced-motion a troca continua, mas sem animação.
    var adiadoAte = 0, sobre = false, desligado = false;
    function parar() { adiadoAte = Date.now() + 10000; }
    ['pointerdown', 'wheel', 'touchstart'].forEach(function (ev) { track.addEventListener(ev, parar, { passive: true }); });
    car.addEventListener('mouseenter', function () { sobre = true; });
    car.addEventListener('mouseleave', function () { sobre = false; });
    car.addEventListener('focusin', function () { sobre = true; });
    car.addEventListener('focusout', function () { sobre = false; });

    var play = $('.carousel__play', car);
    if (play) play.addEventListener('click', function (e) {
      e.stopPropagation();
      desligado = !desligado;
      play.setAttribute('aria-pressed', desligado ? 'true' : 'false');
      play.setAttribute('aria-label', desligado ? 'Retomar a troca automática' : 'Pausar a troca automática');
      play.textContent = desligado ? '▶' : '❚❚';
    });

    setInterval(function () {
      if (desligado || sobre || document.hidden || Date.now() < adiadoAte) return;
      var r = car.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      if (fim()) ir(0); else ir(atual() + 1);
    }, 6000);
    sync();
  });

  /* ---------------------------------------------------------------
     11. Avisos do posto
         data-ate: o aviso some no dia seguinte e ganha o "Válido até".
         data-de: só aparece a partir desse dia. Datas em AAAA-MM-DD,
         comparadas com a data local (não UTC). Sem aviso ativo, mostra
         a mensagem de vazio; com aviso, acende o ponto do seletor.
     --------------------------------------------------------------- */
  var avisos = $$('.aviso');
  if (avisos.length) {
    var agora = new Date();
    var dois  = function (n) { return (n < 10 ? '0' : '') + n; };
    var hoje  = agora.getFullYear() + '-' + dois(agora.getMonth() + 1) + '-' + dois(agora.getDate());
    var dataOk = function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(d || ''); };
    var ativos = 0;

    avisos.forEach(function (li) {
      var de  = li.getAttribute('data-de');
      var ate = li.getAttribute('data-ate');
      if ((de && !dataOk(de)) || (ate && !dataOk(ate))) {
        console.warn('Aviso do posto com data fora do formato AAAA-MM-DD:', li);
      }
      var vivo = !(dataOk(de) && de > hoje) && !(dataOk(ate) && ate < hoje);
      li.hidden = !vivo;
      if (!vivo) return;
      ativos++;
      if (dataOk(ate) && !$('.aviso__validade', li)) {
        var p = ate.split('-');
        var val = document.createElement('span');
        val.className = 'aviso__validade';
        val.textContent = 'Válido até ' + p[2] + '/' + p[1] +
          (+p[0] !== agora.getFullYear() ? '/' + p[0] : '');
        li.appendChild(val);
      }
    });

    var vazio = $('.avisos__vazio');
    if (vazio) vazio.hidden = ativos > 0;

    var ponto = $('.hero__switch-dot');
    if (ponto && ativos) {
      ponto.hidden = false;
      ponto.parentNode.setAttribute('aria-label', 'Posto: há avisos e promoções');
    }
  }

})();
