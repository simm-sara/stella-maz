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

  /* pista: uma volta por fora (o treino que se vê), depois uma por dentro (o que faz ele funcionar) */
  var svg = document.getElementById('pista-svg');
  if(!svg) return;
  var NS = 'http://www.w3.org/2000/svg';
  var corredor = document.getElementById('corredor'), gEst = document.getElementById('estacoes'), gTexto = document.getElementById('pista-texto');
  var rotulo = document.getElementById('pista-rotulo'), palavra = document.getElementById('pista-palavra'), frase = document.getElementById('pista-frase');
  var voltas = [
    {nome:'por fora', r:140, cor:'#ffffff', raia:document.getElementById('raia-fora'), textos:[
      ['Corrida','constância antes de distância'],
      ['Musculação','carga que sobe sem pressa'],
      ['CrossFit','o exercício adaptado a cada pessoa']]},
    {nome:'por dentro', r:86, cor:'#d3e3cf', raia:document.getElementById('raia-dentro'), textos:[
      ['Biomecânica','como o seu corpo se move'],
      ['Fisiologia','como o seu corpo se adapta'],
      ['Força','o que sustenta todo movimento']]}
  ];
  var TRECHO = 4000, TROCA = 900, MEIA = 120, atual = '';
  /* ponto na raia de raio r, com f de 0 a 1 a partir do meio da reta de cima */
  function ponto(f, r){
    var curva = Math.PI*r, d = f*(4*MEIA + 2*curva), a;
    if(d < MEIA) return [400 + d, 190 - r];
    d -= MEIA;
    if(d < curva){ a = d/r; return [400 + MEIA + r*Math.sin(a), 190 - r*Math.cos(a)]; }
    d -= curva;
    if(d < 2*MEIA) return [400 + MEIA - d, 190 + r];
    d -= 2*MEIA;
    if(d < curva){ a = d/r; return [400 - MEIA - r*Math.sin(a), 190 + r*Math.cos(a)]; }
    return [400 - MEIA + d - curva, 190 - r];
  }
  voltas.forEach(function(v){
    v.marcas = v.textos.map(function(_, i){
      var p = ponto(i/v.textos.length, v.r), c = document.createElementNS(NS,'circle');
      c.setAttribute('cx',p[0]); c.setAttribute('cy',p[1]); c.setAttribute('r',5);
      c.setAttribute('fill','#111111'); c.setAttribute('stroke',v.cor); c.setAttribute('stroke-width','2');
      c.setAttribute('class','pista__raia');
      gEst.appendChild(c); return c;
    });
  });
  function mostrar(v, i){
    if(atual === v + '-' + i) return; atual = v + '-' + i;
    voltas.forEach(function(o, k){
      [o.raia].concat(o.marcas).forEach(function(e){ e.style.opacity = k === v ? 1 : .3; });
    });
    rotulo.textContent = voltas[v].nome;
    palavra.textContent = voltas[v].textos[i][0]; palavra.setAttribute('fill', voltas[v].cor);
    frase.textContent = voltas[v].textos[i][1];
    corredor.setAttribute('fill', voltas[v].cor);
    if(!calmo && gTexto.animate) gTexto.animate([{opacity:0},{opacity:1}], {duration:400, easing:'ease-out'});
  }
  function mover(t){
    var volta = 3*TRECHO, ciclo = volta + TROCA;
    t = t % (2*ciclo);
    var v = t < ciclo ? 0 : 1, u = t - v*ciclo, p;
    if(u < volta){
      p = ponto(u/volta, voltas[v].r);
      mostrar(v, Math.floor(u/TRECHO));
    } else {
      /* troca de raia, na reta de cima */
      var k = (u - volta)/TROCA; k = k*k*(3 - 2*k);
      p = [400, 190 - (voltas[v].r + (voltas[1-v].r - voltas[v].r)*k)];
      mostrar(1-v, 0);
    }
    corredor.setAttribute('cx',p[0]); corredor.setAttribute('cy',p[1]);
  }
  mover(0);
  if(calmo) return;
  var t0 = null, visivel = false, acumulado = 0;
  function quadro(t){
    if(!visivel){ t0 = null; return; }
    if(t0 !== null) acumulado += Math.min(t - t0, 100);
    t0 = t;
    mover(acumulado);
    requestAnimationFrame(quadro);
  }
  new IntersectionObserver(function(es){
    var v = es[es.length-1].isIntersecting;
    if(v && !visivel){ visivel = true; requestAnimationFrame(quadro); } else { visivel = v; }
  }).observe(svg);
})();
