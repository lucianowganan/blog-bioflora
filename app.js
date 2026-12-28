// Blog Bioflora: busca, filtro por tema e carrossel
(function () {
  var norm = function (t) { return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var palavras = function (t) { return norm(t).replace(/-/g, '').split(/[^a-z0-9]+/).concat(norm(t).split(/[^a-z0-9]+/)).filter(Boolean); };
  var list = document.querySelector('.list');
  var rows = [].slice.call(document.querySelectorAll('.list .row'));
  var noresult = document.querySelector('.noresult');
  var filtro = document.querySelector('.filtro');
  var cats = document.querySelector('.cats');
  // Categorias: a chave é a mesma do data-tema de cada linha no index.html
  var temas = { sono: 'Sono', pele: 'Pele e cabelo', suplementos: 'Suplementos', articulacoes: 'Articulações', fitoterapicos: 'Fitoterápicos', manipulacao: 'Manipulação', mulher: 'Saúde da mulher', 'saude-bucal': 'Saúde bucal', pets: 'Pets' };
  var vazias = ' a o e as os um uma de do da dos das para pra por que com sem em no na nos nas eu meu minha se ou serve como qual quais quando tem ter ser melhor bom boa remedio tomar usar uso ';
  // Quem busca uma palavra do grupo também encontra as outras
  var grupos = ['sono dormir insonia', 'ansiedade ansioso ansiosa nervosismo estresse stress calmante', 'cansaco cansado cansada fadiga energia disposicao desanimo',
    'cabelo calvicie careca calvo', 'pele rosto facial skincare', 'ruga linhas flacidez firmeza', 'pet cachorro gato cao animal veterinario veterinaria',
    'articulacao articulacoes junta juntas joelho artrose', 'dente dental boca bucal gengiva halito', 'menopausa climaterio calorao fogacho fogachos',
    'receita orcamento', 'endereco onde localizacao', 'horario aberto'].map(function (g) { return g.split(' '); });

  function dist(a, b) { // diferença de letras entre duas palavras
    if (Math.abs(a.length - b.length) > 2) return 9;
    var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) { var c = [i]; for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[b.length];
  }
  var igual = function (w, t) { return w === t || w + 's' === t || t + 's' === w; };
  var docs = rows.map(function (r) {
    return { r: r, c: [[palavras(r.querySelector('h3').textContent), 6], [palavras([].map.call(r.querySelectorAll('.tag:not(.hl)'), function (t) { return t.textContent; }).join(' ')), 4], [palavras(r.dataset.busca), 2]] };
  });
  function nota(d, bate) { return d.c.reduce(function (s, c) { return s + (c[0].some(bate) ? c[1] : 0); }, 0); }
  function notas(t) { // tenta a palavra e os sinônimos; depois o começo da palavra; por fim, erro de digitação
    var sin = grupos.filter(function (g) { return g.some(function (x) { return igual(x, t); }); })[0] || [];
    var n = docs.map(function (d) { return nota(d, function (w) { return igual(w, t); }) * 2 + nota(d, function (w) { return sin.some(function (x) { return igual(w, x); }); }); });
    if (!n.some(Boolean) && t.length > 1) n = docs.map(function (d) { return nota(d, function (w) { return w.indexOf(t) === 0; }); });
    if (!n.some(Boolean) && t.length > 3) n = docs.map(function (d) { return nota(d, function (w) { return w.length > 3 && dist(w, t) <= (t.length > 7 ? 2 : 1); }); });
    return n;
  }
  function buscar(q) {
    var todos = norm(q).split(/[^a-z0-9-]+/).map(function (t) { return t.replace(/-/g, ''); }).filter(Boolean);
    var termos = todos.filter(function (t) { return vazias.indexOf(' ' + t + ' ') < 0; });
    if (!termos.length) termos = todos;
    var n = termos.map(notas);
    return docs.map(function (d, i) { return { r: d.r, i: i, ok: n.length > 0 && n.every(function (x) { return x[i] > 0; }), s: n.reduce(function (s, x) { return s + x[i]; }, 0) }; })
      .filter(function (x) { return x.ok; }).sort(function (a, b) { return b.s - a.s || a.i - b.i; }).map(function (x) { return x.r; });
  }

  function aplicar(q, tema) {
    if (!temas[tema]) tema = '';
    var achou = q ? buscar(q) : rows.filter(function (r) { return !tema || r.dataset.tema.split(' ').indexOf(tema) > -1; });
    rows.forEach(function (r) { r.hidden = achou.indexOf(r) < 0; });
    achou.concat(rows.filter(function (r) { return r.hidden; })).forEach(function (r) { list.appendChild(r); });
    if (noresult) {
      noresult.hidden = achou.length > 0;
      noresult.querySelector('.na-loja').href = 'https://www.farmaciabioflora.com.br/' + (q ? 'busca?q=' + encodeURIComponent(q) : '');
    }
    if (filtro) {
      filtro.hidden = !q;
      filtro.querySelector('span').textContent = q ? (achou.length === 1 ? '1 resultado' : achou.length + ' resultados') + ' para “' + q + '”' : '';
    }
    if (cats) [].forEach.call(cats.children, function (b) { var on = !q && b.dataset.t === tema; b.setAttribute('aria-pressed', on); });
  }

  var form = document.getElementById('busca'), form2 = document.querySelector('.busca2');
  if (form && form2 && rows.length) {
    // "novo" some sozinho depois de 21 dias
    rows.forEach(function (r) {
      var m = r.querySelector('.date').textContent.match(/(\d\d)\/(\d\d)\/(\d\d)/), h = r.querySelector('.tag.hl');
      if (m && h && h.textContent === 'novo' && Date.now() - new Date(2000 + +m[3], m[2] - 1, +m[1]) > 21 * 864e5) h.remove();
    });
    var mostrar = function (q, tema, rolar) {
      form.q.value = form2.q.value = q;
      history.replaceState(null, '', q ? '?q=' + encodeURIComponent(q) + '#guias' : tema ? '?tema=' + tema + '#guias' : location.pathname);
      aplicar(q, tema);
      if (rolar) document.getElementById('guias').scrollIntoView({ behavior: 'smooth' });
    };
    [''].concat(Object.keys(temas)).forEach(function (t) {
      var n = rows.filter(function (r) { return !t || r.dataset.tema.split(' ').indexOf(t) > -1; }).length;
      if (!n) return;
      var b = document.createElement('button'); b.type = 'button'; b.dataset.t = t;
      b.innerHTML = (t ? temas[t] : 'Todos') + '<small>' + n + '</small>';
      b.addEventListener('click', function () { mostrar('', t); });
      cats.appendChild(b);
    });
    var p = new URLSearchParams(location.search), q0 = (p.get('q') || '').trim();
    form.q.value = form2.q.value = q0;
    aplicar(q0, p.get('tema') || '');
    var on = cats.querySelector('[aria-pressed=true]'); if (on) cats.scrollLeft = on.offsetLeft - cats.offsetLeft - 14;
    form.addEventListener('submit', function (e) { e.preventDefault(); mostrar(form.q.value.trim(), '', true); });
    form2.addEventListener('submit', function (e) { e.preventDefault(); mostrar(form2.q.value.trim(), ''); form2.q.blur(); });
    form2.q.addEventListener('input', function () { form.q.value = form2.q.value; aplicar(form2.q.value.trim(), ''); });
    form.q.addEventListener('input', function () { if (!form.q.value) mostrar('', ''); });
    filtro.querySelector('button').addEventListener('click', function () { mostrar('', ''); });
    document.addEventListener('click', function (e) { // cartões de tema na própria página inicial
      var a = e.target.closest && e.target.closest('a[href^="/?tema="]'); if (!a || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); mostrar('', a.getAttribute('href').match(/tema=([\w-]+)/)[1], true);
    });
  }

  // Carrossel
  var car = document.getElementById('carrossel');
  if (car) {
    var slides = [].slice.call(car.querySelectorAll('.slide')), dots = [].slice.call(car.querySelectorAll('.dots button')), i = 0, timer;
    var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function ir(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('on', k === i); s.tabIndex = k === i ? 0 : -1; });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i); d.setAttribute('aria-selected', k === i); });
    }
    function play() { if (!reduz) { clearInterval(timer); timer = setInterval(function () { ir(i + 1); }, 5000); } }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { ir(k); play(); }); });
    car.addEventListener('mouseenter', function () { clearInterval(timer); });
    car.addEventListener('mouseleave', play);
    var x0 = null;
    car.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    car.addEventListener('touchend', function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { ir(i + (dx < 0 ? 1 : -1)); play(); }
    });
    ir(0); play();
  }
})();

// nav fica "vidro" ao rolar
(function(){var n=document.querySelector(".nav");if(!n)return;var f=function(){n.classList.toggle("stuck",scrollY>40)};addEventListener("scroll",f,{passive:true});f();})();

// Sumário: destaca a seção que está na tela
(function(){var links=[].slice.call(document.querySelectorAll('.toc a'));if(!links.length||!('IntersectionObserver' in window))return;
var mapa={};links.forEach(function(a){var id=a.getAttribute('href').slice(1),h=document.getElementById(id);if(h)mapa[id]=a;});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.remove('on')});var a=mapa[e.target.id];if(a)a.classList.add('on');}})},{rootMargin:'-120px 0px -65% 0px'});
Object.keys(mapa).forEach(function(id){io.observe(document.getElementById(id))});})();

// Botão "voltar ao topo"
(function(){var b=document.createElement('button');b.className='topo';b.type='button';b.setAttribute('aria-label','Voltar ao início da página');
b.innerHTML='<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
document.body.appendChild(b);b.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
var f=function(){b.classList.toggle('on',scrollY>600)};addEventListener('scroll',f,{passive:true});f();})();

// Leia também: 1 artigo do mesmo tema + 2 aleatórios
(function(){var box=document.querySelector('.recs');if(!box)return;
var P=[
{u:'/menopausa-e-climaterio',t:'Menopausa e climatério: o guia completo',r:'Guia completo',img:'/img/capas/menopausa.jpg',c:'foto',tema:'mulher'},
{u:'/biosil-para-que-serve',t:'BioSil: composição, para que serve e como tomar',r:'Suplementos',img:'/img/capas/biosil.jpg',c:'foto',tema:'suplementos pele'},
{u:'/syn-ake-veneno-de-cobra',t:'Syn-Ake: tem mesmo veneno de cobra?',r:'Pele',img:'/img/capas/synake.jpg',c:'foto',tema:'pele'},
{u:'/curcuma-para-que-serve',t:'Cúrcuma: para que serve e como tomar',r:'Fitoterápico',img:'/img/capas/curcuma.jpg',c:'foto',tema:'fitoterapicos articulacoes'},
{u:'/probioticos-para-que-servem',t:'Probióticos: para que servem e quando tomar',r:'Suplementos',img:'/img/capas/probioticos.jpg',c:'foto',tema:'suplementos'},
{u:'/receita-manipulada',t:'Receita manipulada: o que precisa ter e validade',r:'Manipulação',img:'/img/capas/receita.jpg',c:'foto',tema:'manipulacao'},
{u:'/capsule-cream',t:'Capsule Cream: o que é e como usar',r:'Pele',img:'/img/capas/capsule-cream.jpg',c:'foto',tema:'pele'},
{u:'/manipulacao-veterinaria',t:'Manipulação veterinária: remédio sob medida para pets',r:'Pets',img:'/img/capas/vet.jpg',c:'foto',tema:'pets manipulacao'},
{u:'/5-htp-para-que-serve',t:'5-HTP: para que serve e quem não deve usar',r:'Suplementos',img:'/img/capas/htp.jpg',c:'foto',tema:'sono suplementos'},
{u:'/minoxidil-como-usar',t:'Minoxidil: como usar e quanto tempo esperar',r:'Cabelos',img:'/img/capas/cabelo.jpg',c:'foto',tema:'pele'},
{u:'/magnesio-e-coenzima-q10',t:'Magnésio e coenzima Q10: dá para tomar juntos?',r:'Energia',img:'/img/capas/energia.jpg',c:'foto',tema:'suplementos'},
{u:'/rotina-de-skincare',t:'Rotina de skincare: a ordem certa',r:'Pele',img:'/img/capas/skincare.jpg',c:'foto',tema:'pele'},
{u:'/tipos-de-magnesio',t:'Tipos de magnésio: qual escolher',r:'Suplementos',img:'/img/capas/magnesio.jpg',c:'foto',tema:'suplementos sono'},
{u:'/como-dormir-melhor',t:'Como dormir melhor: o guia do sono',r:'Guia completo',img:'/img/capas/sono.jpg',c:'foto',tema:'sono fitoterapicos'},
{u:'/ghk-cu-para-que-serve',t:'GHK-Cu: o que é, para que serve e como usar',r:'Pele',img:'/img/capas/ghk-cu.jpg',c:'foto',tema:'pele'},
{u:'/farmacia-de-manipulacao-como-funciona',t:'Farmácia de manipulação: o que é e como funciona',r:'Guia completo',img:'/img/capas/manipulacao.jpg',c:'foto',tema:'manipulacao'},
{u:'/colageno-tipo-2-ou-hidrolisado',t:'Colágeno tipo 2 ou hidrolisado: qual escolher',r:'Articulações',img:'/img/capas/colageno.jpg',c:'foto',tema:'articulacoes suplementos'},
{u:'/saude-das-articulacoes',t:'Saúde das articulações: o guia completo',r:'Guia completo',img:'/img/capas/articulacoes.jpg',c:'foto',tema:'articulacoes fitoterapicos suplementos'},
{u:'/passiflora-para-que-serve',t:'Passiflora: para que serve e como tomar',r:'Fitoterápico',img:'/img/capas/passiflora.jpg',c:'foto',tema:'fitoterapicos sono'},
{u:'/amora-para-menopausa',t:'Amora para menopausa',r:'Saúde da mulher',img:'/img/capas/amora.jpg',c:'foto',tema:'mulher fitoterapicos'},
{u:'/oleo-de-melaleuca-nos-dentes',t:'Óleo de melaleuca nos dentes',r:'Saúde bucal',img:'/img/capas/melaleuca.jpg',c:'foto',tema:'saude-bucal manipulacao'},
{u:'/farmacia-de-manipulacao-itajuba',t:'Farmácia de manipulação em Itajubá',r:'Manipulação',img:'/img/fachada.jpg',c:'foto',tema:'manipulacao'}];
var aqui=location.pathname.replace(/\.html$/,'').replace(/\/$/,'');var eu=P.filter(function(p){return p.u===aqui})[0];
var resto=P.filter(function(p){return p!==eu});var sh=function(l){return l.map(function(x){return[Math.random(),x]}).sort(function(a,b){return a[0]-b[0]}).map(function(x){return x[1]})};
var temas=eu?eu.tema.split(' '):['manipulacao'];
var rel=sh(resto).sort(function(a,b){var f=function(p){return p.tema.split(' ').filter(function(t){return temas.indexOf(t)>-1}).length};return f(b)-f(a)})[0];
var lista=[rel].concat(sh(resto.filter(function(p){return p!==rel})).slice(0,2));
box.innerHTML='<h2 class="cal">Leia também</h2><div class="recs-g">'+lista.map(function(p){return '<a class="rec '+p.c+'" href="'+p.u+'"><span class="im"><img src="'+p.img+'" alt="" loading="lazy"></span><span class="rot">'+p.r+'</span><b>'+p.t+'</b><span class="vai">Ler artigo →</span></a>'}).join('')+'</div>';})();

// Aviso de cookies (Google Analytics só grava cookies após "Aceitar")
(function(){var K='bf_cookies',v=null;try{v=localStorage.getItem(K)}catch(e){}
function salvar(x){try{localStorage.setItem(K,x)}catch(e){}if(window.gtag)gtag('consent','update',{analytics_storage:x==='sim'?'granted':'denied'})}
function abrir(){if(document.querySelector('.cookies'))return;var d=document.createElement('div');d.className='cookies';d.setAttribute('role','dialog');d.setAttribute('aria-label','Aviso de cookies');
d.innerHTML='<p>Usamos cookies de análise (Google Analytics) para saber quais conteúdos ajudam mais. <a href="/privacidade#cookies">Saiba mais</a></p><div><button type="button" data-v="nao">Recusar</button><button type="button" data-v="sim" class="ok">Aceitar</button></div>';
d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;salvar(b.dataset.v);d.remove()});document.body.appendChild(d)}
if(v!=='sim'&&v!=='nao')abrir();
document.querySelectorAll('[data-cookies-reabrir]').forEach(function(l){l.addEventListener('click',function(e){e.preventDefault();abrir()})});})();

// Capa em vídeo: respeita quem pediu menos movimento no aparelho
(function(){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.querySelectorAll('.capa-foto video').forEach(function(v){v.removeAttribute('autoplay');v.pause()});})();
