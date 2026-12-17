/*
 * Teia — interações (migradas de teia-teste/public/assets/js/site.js). A página funciona sem JavaScript;
 * o menu mobile do cabeçalho fica em packages/ui (menu.ts).
 */

// ---------- Âncoras: move o foco para a seção (acessibilidade) ----------
document.addEventListener('click', (ev) => {
  const link = ev.target instanceof Element ? ev.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
  const id = link?.getAttribute('href')?.slice(1);
  const alvo = id ? document.getElementById(id) : null;
  if (!alvo) return;
  if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
  setTimeout(() => alvo.focus({ preventScroll: true }), 0);
});

// ---------- Carrossel de fotos (com 2 ou mais fotos) ----------
for (const galeria of document.querySelectorAll<HTMLElement>('[data-gallery]')) {
  const slides = [...galeria.querySelectorAll<HTMLElement>('[data-slide]')];
  const pontos = [...galeria.querySelectorAll<HTMLButtonElement>('[data-dot]')];
  if (slides.length < 2) continue;
  let atual = 0;
  const mostrar = (i: number): void => {
    atual = (i + slides.length) % slides.length;
    slides.forEach((s, n) => { s.hidden = n !== atual; });
    pontos.forEach((p, n) => p.setAttribute('aria-pressed', n === atual ? 'true' : 'false'));
  };
  for (const ponto of pontos) {
    ponto.addEventListener('click', () => mostrar(Number(ponto.dataset.dot)));
    ponto.addEventListener('keydown', (ev) => {
      if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
      ev.preventDefault();
      mostrar(atual + (ev.key === 'ArrowRight' ? 1 : -1));
      pontos[atual]?.focus();
    });
  }
  // Gesto de arrastar no celular.
  const quadro = galeria.querySelector<HTMLElement>('.gallery__frame');
  let inicioX: number | null = null;
  quadro?.addEventListener('touchstart', (ev) => { inicioX = ev.touches[0]?.clientX ?? null; }, { passive: true });
  quadro?.addEventListener('touchend', (ev) => {
    const fimX = ev.changedTouches[0]?.clientX;
    if (inicioX === null || fimX === undefined) return;
    const dx = fimX - inicioX;
    if (Math.abs(dx) > 40) mostrar(atual + (dx < 0 ? 1 : -1));
    inicioX = null;
  });
}

// ---------- Mapa interativo (Google My Maps), carregado sozinho ----------
// A prévia (imagem) vira o mapa do Google quando a pessoa chega perto da seção (300 px antes de aparecer).
// O cartão mostra só o mapa (TE-01). Decisão H-16 (docs/DECISOES_HOME.md): antes era só no
// clique (LGPD); agora o Google carrega para quem rolar até o mapa, o que deve constar na política de privacidade.
// Navegador sem IntersectionObserver (muito antigo): aparece o botão, como antes.
// A CSP (public/.htaccess) libera frame-src só para https://www.google.com.
const cartao = document.querySelector<HTMLElement>('.map-card');
if (cartao) {
  const previa = cartao.querySelector<HTMLElement>('.map-card__previa');
  const botao = cartao.querySelector<HTMLButtonElement>('[data-mapa-botao]');
  const url = cartao.dataset.mapa ?? '';
  if (previa && /^https:\/\/www\.google\.com\/maps\/d\/(u\/\d+\/)?embed\?/.test(url)) {
    const carregarMapa = (): void => {
      const frame = document.createElement('iframe');
      frame.src = url;
      frame.title = cartao.dataset.mapaTitulo ?? 'Mapa interativo';
      frame.className = 'map-card__frame';
      frame.allowFullscreen = true;
      frame.loading = 'lazy';
      previa.replaceChildren(frame);
    };
    if ('IntersectionObserver' in window) {
      const observador = new IntersectionObserver((entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        observador.disconnect();
        carregarMapa();
      }, { rootMargin: '300px 0px' });
      observador.observe(cartao);
    } else if (botao) {
      botao.hidden = false;
      botao.addEventListener('click', carregarMapa, { once: true });
    }
  }
}
