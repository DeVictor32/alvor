// ALVOR — barra fixa: aparece quando o botão do hero sai do ecrã

const botaoDoHero = document.getElementById('botao-hero');
const barraFixa = document.getElementById('barra-fixa');

const vigia = new IntersectionObserver(function (entradas) {
  barraFixa.classList.toggle('mostrar', !entradas[0].isIntersecting);
});

vigia.observe(botaoDoHero);