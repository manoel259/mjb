/* Universo das Sobrancelhas — interações leves (sem bibliotecas) */
(function () {
  var page = document.querySelector('.us-page');
  if (!page) return;
  page.classList.add('us-js');

  // 1) Animação de entrada ao rolar
  var reveals = page.querySelectorAll('.us-reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  // 2) Vídeo da área de estudos (Vimeo): só carrega quando chega perto da tela
  page.querySelectorAll('iframe[data-src]').forEach(function (f) {
    var load = function () { if (!f.src) f.src = f.getAttribute('data-src'); };
    if ('IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { load(); o.disconnect(); }
      }, { rootMargin: '400px' });
      o.observe(f);
    } else { load(); }
  });

  // 3) Depoimentos do YouTube: troca a miniatura pelo vídeo ao clicar
  page.querySelectorAll('[data-yt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-yt');
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0';
      iframe.title = btn.getAttribute('aria-label') || 'Depoimento';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      btn.innerHTML = '';
      btn.appendChild(iframe);
    }, { once: true });
  });

  // 4) Setas dos carrosséis
  page.querySelectorAll('[data-carousel]').forEach(function (c) {
    var track = c.querySelector('.us-carousel__track');
    var step = function (dir) {
      var item = track.firstElementChild;
      var w = item ? item.getBoundingClientRect().width + 16 : 300;
      track.scrollBy({ left: dir * w, behavior: 'smooth' });
    };
    var prev = c.querySelector('.us-carousel__btn--prev');
    var next = c.querySelector('.us-carousel__btn--next');
    if (prev) prev.addEventListener('click', function () { step(-1); });
    if (next) next.addEventListener('click', function () { step(1); });
  });

  // 5) Barra fixa no celular: aparece depois do topo e some quando a oferta está na tela
  var sticky = page.querySelector('.us-sticky');
  var hero = page.querySelector('.us-hero');
  var offer = document.getElementById('nail0102');
  if (sticky && hero && offer && 'IntersectionObserver' in window) {
    var heroVisible = true, offerVisible = false;
    var update = function () { sticky.classList.toggle('is-visible', !heroVisible && !offerVisible); };
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }).observe(hero);
    new IntersectionObserver(function (e) { offerVisible = e[0].isIntersecting; update(); }).observe(offer);
  }

  // 6) Rolagem suave para a oferta
  page.querySelectorAll('a[href="#nail0102"]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      if (!offer) return;
      ev.preventDefault();
      offer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#nail0102');
    });
  });
})();
