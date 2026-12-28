// Banners do Blog Bioflora: edite só esta lista para trocar as propagandas.
// formato: "v" = vertical (lateral dos posts) · "h" = horizontal (faixa entre seções)
// Para usar arte pronta do design: arte: { v: { src: '/img/banners/x-v.webp' }, h: { src: '/img/banners/x-h.webp', mobile: '/img/banners/x-h-mobile.webp' } }
(function () {
  var Y = 'https://images.yampi.me/assets/stores/farmacia-bioflora/uploads/images/';
  var BANNERS = [
    { id: 'amora', rotulo: 'Da nossa loja', cor: 'laranja', titulo: 'Amora 600mg', texto: 'Extrato da folha, manipulado em Itajubá.', cta: 'Ver na loja →',
      img: '/img/produtos/amora.png',
      url: 'https://www.farmaciabioflora.com.br/amora-600mg-alivia-os-sintomas-da-menopausa-6360117d90bd2/p' },
    { id: 'melaleuca', rotulo: 'Da nossa loja', cor: 'prata', titulo: 'Enxaguatório com melaleuca', texto: 'Antisséptico na diluição certa para o dia a dia.', cta: 'Ver na loja →',
      img: '/img/produtos/melaleuca.png',
      url: 'https://www.farmaciabioflora.com.br/enxaguatorio-bucal-com-oe-melaleuca-antisseptico/p' },
    { id: 'whatsapp', rotulo: 'Bioflora', cor: 'vinho', titulo: 'Tem uma receita?', texto: 'Mande a foto pelo WhatsApp e receba o orçamento na hora.', cta: 'Pedir pelo WhatsApp →',
      img: null, url: 'https://wa.me/5535984493997?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Bioflora.' },
    { id: 'magnesio', rotulo: 'Da nossa loja', cor: 'laranja2', titulo: 'Blend 6 Magnésios', texto: 'Seis tipos de magnésio em uma cápsula.', cta: 'Ver na loja →',
      img: '/img/produtos/magnesio.png',
      url: 'https://www.farmaciabioflora.com.br/blend-6-magnesios/p' }
    ,{ id: 'passiflora', rotulo: 'Da nossa loja', cor: 'roxo', titulo: 'Passiflora 300mg', texto: 'Extrato da flor do maracujá, para usar à noite.', cta: 'Ver na loja →',
      img: '/img/produtos/passiflora.png', url: 'https://www.farmaciabioflora.com.br/passiflora-maracuja-300mg-com-60-capsulas/p' }
    ,{ id: 'colageno2', rotulo: 'Da nossa loja', cor: 'laranja', titulo: 'Colágeno Tipo II 40mg', texto: 'Não desnaturado, uma cápsula ao dia.', cta: 'Ver na loja →',
      img: '/img/produtos/colageno2.png', url: 'https://www.farmaciabioflora.com.br/colageno-tipo-2-generico-uc-ll/p' }
    ,{ id: 'ghk', rotulo: 'Lançamento', cor: 'azul', titulo: 'Sérum GHK-Cu', texto: '+ triplo ácido hialurônico, 30 mL.', cta: 'Ver na loja →',
      img: '/img/produtos/ghk.png', url: 'https://www.farmaciabioflora.com.br/serum-ghk-cu-triplo-acido-hialuronico/p' }
    ,{ id: 'minoxidil', rotulo: 'Da nossa loja', cor: 'azul', titulo: 'Minoxidil Turbinado', texto: 'Minoxidil 5%, cafeína e capsicum, 60 mL.', cta: 'Ver na loja →',
      img: '/img/produtos/minoxidil.png', url: 'https://www.farmaciabioflora.com.br/minoxidil-turbinado-60ml/p' }
    ,{ id: 'q10', rotulo: 'Da nossa loja', cor: 'laranja', titulo: 'Coenzima Q10 100mg', texto: 'Uma cápsula por dia, 30 cápsulas.', cta: 'Ver na loja →',
      img: '/img/produtos/q10.png', url: 'https://www.farmaciabioflora.com.br/coenzima-q10-100mg-30-capsulas-6360117c8e3bc/p' }
    ,{ id: 'htp', rotulo: 'Da nossa loja', cor: 'roxo', titulo: '5-HTP 50mg', texto: '60 cápsulas, com orientação da farmacêutica.', cta: 'Ver na loja →',
      img: '/img/produtos/htp.png', url: 'https://www.farmaciabioflora.com.br/5-htp-hidroxitriptofano-50mg/p' }
    ,{ id: 'niacinamida', rotulo: 'Da nossa loja', cor: 'dourado', titulo: 'Sérum Niacinamida', texto: 'Vitamina B3 a 5%, 30 mL.', cta: 'Ver na loja →',
      img: '/img/produtos/niacinamida.png', url: 'https://www.farmaciabioflora.com.br/serum-niacinamida/p' }
    ,{ id: 'biosil', rotulo: 'Da nossa loja', cor: 'azul', titulo: 'BioSil 520mg', texto: 'Silício com colina, uma cápsula ao dia.', cta: 'Ver na loja →',
      img: '/img/produtos/biosil.png', url: 'https://www.farmaciabioflora.com.br/biosil-520mg-30-capsulas/p' }
    ,{ id: 'synake', rotulo: 'Da nossa loja', cor: 'dourado', titulo: 'Creme Syn-Ake 3%', texto: 'Com Densiskin D+1, 30 g.', cta: 'Ver na loja →',
      img: '/img/produtos/synake.png', url: 'https://www.farmaciabioflora.com.br/syn-ake-veneno-de-cobra-efeito-botox/p' }
    ,{ id: 'curcuma', rotulo: 'Da nossa loja', cor: 'laranja', titulo: 'Cúrcuma 500mg', texto: 'Extrato com 95% de curcuminoides.', cta: 'Ver na loja →',
      img: '/img/produtos/curcuma.png', url: 'https://www.farmaciabioflora.com.br/curcuma-longa-500mg-60-capsulas-6360117c57b4e/p' }
    ,{ id: 'probioticos', rotulo: 'Da nossa loja', cor: 'laranja', titulo: 'Pool de Probióticos', texto: 'Sete microrganismos e fibras, 30 cápsulas.', cta: 'Ver na loja →',
      img: '/img/produtos/probioticos.png', url: 'https://www.farmaciabioflora.com.br/pool-de-probioticos/p' }
    ,{ id: 'vet', rotulo: 'Bioflora Vet', cor: 'petverde', titulo: 'Receita do veterinário?', texto: 'Mande a foto pelo WhatsApp e receba o orçamento.', cta: 'Enviar a receita →',
      img: null, url: 'https://wa.me/5535984493997?text=Ol%C3%A1!%20Quero%20manipular%20uma%20receita%20veterin%C3%A1ria.' }
  ];

  function el(b, formato) {
    var a = document.createElement('a');
    var arte = b.arte && b.arte[formato];
    if (arte) { // banner em arte fechada (imagem pronta do design)
      a.className = 'ad ad-arte ad-' + formato; a.href = b.url; a.target = '_blank'; a.rel = 'noopener sponsored'; a.dataset.banner = b.id;
      a.innerHTML = '<picture>' + (arte.mobile ? '<source media="(max-width:700px)" srcset="' + arte.mobile + '">' : '') +
        '<img src="' + arte.src + '" alt="' + b.titulo + '" loading="lazy"></picture>';
      return a;
    }
    a.className = 'ad ad-' + formato + ' ' + b.cor;
    a.href = b.url; a.target = '_blank'; a.rel = 'noopener sponsored';
    a.dataset.banner = b.id;
    a.innerHTML = '<span class="txt"><span class="rot">' + b.rotulo + '</span><b>' + b.titulo + '</b><span class="t">' + b.texto + '</span>' +
      '<span class="cta-ad">' + b.cta + '</span></span>' +
      (b.img ? '<span class="foto"><img src="' + b.img + '" alt="" loading="lazy"></span>' : '');
    return a;
  }

  var usados = {};
  function escolher(excluir) {
    var lista = BANNERS.filter(function (b) { return !usados[b.id] && b.id !== excluir; });
    if (!lista.length) { usados = {}; lista = BANNERS; }
    var b = lista[Math.floor(Math.random() * lista.length)];
    usados[b.id] = 1; return b;
  }

  document.querySelectorAll('[data-ad]').forEach(function (slot) {
    var formato = slot.dataset.ad, n = +(slot.dataset.qtd || 1);
    if (slot.dataset.produtos) { // só produtos do tema da página
      slot.dataset.produtos.split(' ').forEach(function (id) {
        var b = BANNERS.filter(function (x) { return x.id === id; })[0]; if (b) slot.appendChild(el(b, formato));
      });
      return;
    }
    for (var k = 0; k < n; k++) slot.appendChild(el(escolher(slot.dataset.excluir), formato));
  });
})();
