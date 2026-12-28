(function(){
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* topo: some ao descer, volta ao subir */
  var topo = document.getElementById('topo'), mb = document.getElementById('menu-botao'), antes = window.scrollY;
  function menu(abre){
    topo.classList.toggle('aberto', abre);
    mb.setAttribute('aria-expanded', abre);
    mb.textContent = abre ? 'Fechar' : 'Menu';
    document.body.style.overflow = abre ? 'hidden' : '';
  }
  mb.addEventListener('click', function(){ menu(!topo.classList.contains('aberto')); });
  document.querySelectorAll('#menu a').forEach(function(a){ a.addEventListener('click', function(){ menu(false); }); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && topo.classList.contains('aberto')){ menu(false); mb.focus(); } });
  window.matchMedia('(min-width:901px)').addEventListener('change', function(){ menu(false); });
  function rolagem(){
    var y = window.scrollY;
    topo.classList.toggle('rolou', y > 40);
    if(Math.abs(y - antes) > 6){ topo.classList.toggle('some', y > antes && y > 200 && !topo.classList.contains('aberto')); antes = y; }
  }
  window.addEventListener('scroll', rolagem, {passive:true}); rolagem();

  /* consultoria: as semanas se preenchem uma vez, quando o desenho aparece */
  var ciclo = document.getElementById('ciclo');
  if(ciclo && !calmo && 'IntersectionObserver' in window){
    var fibras = ciclo.querySelectorAll('.fibra');
    ciclo.classList.add('anima');
    var obs = new IntersectionObserver(function(es){
      if(!es[0].isIntersecting) return;
      obs.disconnect();
      fibras.forEach(function(f,i){ setTimeout(function(){ f.classList.add('feita'); }, 200 + i*160); });
    }, {threshold:.5});
    obs.observe(ciclo);
  }

  /* pista: a raia de fora é o treino que se vê; a de dentro, o que faz ele funcionar */
  var svg = document.getElementById('pista-svg');
  if(!svg) return;
  var NS = 'http://www.w3.org/2000/svg';
  var fora = document.getElementById('corredor'), dentro = document.getElementById('corredor-dentro'), corte = document.getElementById('corte');
  var tFora = document.getElementById('pista-fora'), tDentro = document.getElementById('pista-dentro'), tFrase = document.getElementById('pista-frase');
  var gEst = document.getElementById('estacoes');
  var pares = [
    ['Corrida','Biomecânica','como cada passada chega ao corpo'],
    ['Musculação','Fisiologia','como o músculo se adapta à carga'],
    ['CrossFit','Força','o que sustenta cada movimento']
  ];
  var RF = 140, RD = 86, MEIA = 120, CURVA = Math.PI*RF, L = 4*MEIA + 2*CURVA, atual = -1;
  /* posição na raia de raio r, medida pela raia de fora, para os dois pontos andarem alinhados */
  function ponto(d, r){
    var a;
    if(d < MEIA) return [400 + d, 190 - r];
    d -= MEIA;
    if(d < CURVA){ a = d/RF; return [400 + MEIA + r*Math.sin(a), 190 - r*Math.cos(a)]; }
    d -= CURVA;
    if(d < 2*MEIA) return [400 + MEIA - d, 190 + r];
    d -= 2*MEIA;
    if(d < CURVA){ a = d/RF; return [400 - MEIA - r*Math.sin(a), 190 + r*Math.cos(a)]; }
    return [400 - MEIA + d - CURVA, 190 - r];
  }
  function marca(p, cor){
    var c = document.createElementNS(NS,'circle');
    c.setAttribute('cx',p[0]); c.setAttribute('cy',p[1]); c.setAttribute('r',5);
    c.setAttribute('fill','#111111'); c.setAttribute('stroke',cor); c.setAttribute('stroke-width','2');
    gEst.appendChild(c);
  }
  pares.forEach(function(_,i){
    var d = L*i/pares.length;
    marca(ponto(d, RF), '#ffffff'); marca(ponto(d, RD), '#d3e3cf');
  });
  function mover(d){
    var f = ponto(d, RF), n = ponto(d, RD), i = Math.floor(d/L*pares.length);
    fora.setAttribute('cx',f[0]); fora.setAttribute('cy',f[1]);
    dentro.setAttribute('cx',n[0]); dentro.setAttribute('cy',n[1]);
    corte.setAttribute('x1',f[0]); corte.setAttribute('y1',f[1]);
    corte.setAttribute('x2',n[0]); corte.setAttribute('y2',n[1]);
    if(i === atual) return; atual = i;
    tFora.textContent = pares[i][0]; tDentro.textContent = pares[i][1]; tFrase.textContent = pares[i][2];
  }
  mover(0);
  if(calmo) return;
  var t0 = null, visivel = false, acumulado = 0;
  function volta(t){
    if(!visivel){ t0 = null; return; }
    if(t0 !== null) acumulado += Math.min(t - t0, 100);
    t0 = t;
    mover((acumulado/1000*90) % L);
    requestAnimationFrame(volta);
  }
  new IntersectionObserver(function(es){
    var v = es[es.length-1].isIntersecting;
    if(v && !visivel){ visivel = true; requestAnimationFrame(volta); } else { visivel = v; }
  }).observe(svg);
})();
