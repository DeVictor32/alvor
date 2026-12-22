// ALVOR — barra fixa: aparece quando o hero sai do ecrã

const seccaoHero = document.getElementById('hero');
const barraFixa = document.getElementById('barra-fixa');

const vigia = new IntersectionObserver(function (entradas) {
  barraFixa.classList.toggle('mostrar', !entradas[0].isIntersecting);
});

vigia.observe(seccaoHero);
