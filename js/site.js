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

  /* pista: o corredor passa pelas áreas de trabalho */
  var raia = document.getElementById('raia-corredor');
  if(!raia) return;
  var cor = document.getElementById('corredor');
  var gEst = document.getElementById('estacoes'), palavra = document.getElementById('pista-palavra'), frase = document.getElementById('pista-frase');
  var NS = 'http://www.w3.org/2000/svg';
  var estacoes = [
    ['Fisiologia','o corpo se adapta em semanas'],
    ['Biomecânica','cadência, pisada e alinhamento'],
    ['Força','músculo forte protege articulação'],
    ['Corrida','constância antes de distância'],
    ['CrossFit','a escala certa para cada pessoa'],
    ['Musculação','carga que sobe sem pressa']
  ];
  var L = raia.getTotalLength(), marcas = [], atual = -1;
  estacoes.forEach(function(e,i){
    var d = L*(i+0.5)/estacoes.length, p = raia.getPointAtLength(d);
    var c = document.createElementNS(NS,'circle');
    c.setAttribute('cx',p.x); c.setAttribute('cy',p.y); c.setAttribute('r',5);
    c.setAttribute('stroke','#ffffff'); c.setAttribute('stroke-width','2'); gEst.appendChild(c);
    marcas.push({d:d, c:c});
  });
  function ativar(i){
    if(i === atual) return; atual = i;
    marcas.forEach(function(m,k){ m.c.setAttribute('fill', k===i ? '#ffffff' : '#111111'); });
    if(i < 0) return;
    palavra.textContent = estacoes[i][0]; frase.textContent = estacoes[i][1];
  }
  marcas.forEach(function(m){ m.c.setAttribute('fill','#111111'); });
  if(calmo){ ativar(0); }
  else {
    var t0 = null, visivel = false, acumulado = 0;
    function volta(t){
      if(!visivel){ t0 = null; return; }
      if(t0 !== null) acumulado += Math.min(t - t0, 100);
      t0 = t;
      var d = (acumulado/1000*70) % L, p = raia.getPointAtLength(d);
      cor.setAttribute('cx', p.x); cor.setAttribute('cy', p.y);
      var k = acumulado/1000*70 > L ? marcas.length-1 : -1;
      marcas.forEach(function(m,j){ if(d >= m.d) k = j; });
      ativar(k);
      requestAnimationFrame(volta);
    }
    new IntersectionObserver(function(es){
      var v = es[es.length-1].isIntersecting;
      if(v && !visivel){ visivel = true; requestAnimationFrame(volta); } else { visivel = v; }
    }).observe(document.getElementById('pista-svg'));
  }
})();
