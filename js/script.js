// ALVOR — barra fixa e botão de topo: aparecem quando o hero sai do ecrã

const seccaoHero = document.getElementById('hero');
const barraFixa = document.getElementById('barra-fixa');
const botaoTopo = document.getElementById('voltar-topo');

const vigia = new IntersectionObserver(function (entradas) {
  barraFixa.classList.toggle('mostrar', !entradas[0].isIntersecting);
  botaoTopo.classList.toggle('mostrar', !entradas[0].isIntersecting);
});

vigia.observe(seccaoHero);