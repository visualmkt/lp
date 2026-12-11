// Gera/atualiza páginas de SEO da Arte Final. Rodar: node c:/lp/artefinal/_tools/seo-paginas.js
// Fonte dos fatos: Instagram @artefinal_brasil (legendas de nov-dez/2026), ficha Google (167 avaliações, 4,7) e prints do André.
const fs = require('fs');
const ROOT = 'c:/lp/artefinal/', SITE = 'https://artefinalbrasil.com';
const rd = f => fs.readFileSync(ROOT + f, 'utf8'), wr = (f, t) => fs.writeFileSync(ROOT + f, t);
const TODAY = '2026-12-11';

// ───────────────────────── 1) atualizações de números nas páginas existentes ─────────────────────────
const existentes = ['index.html', 'sobre.html', 'meta.html', 'portfolio.html', 'servicos/fachada.html', 'servicos/letra-caixa.html', 'servicos/totem.html', 'servicos/placas.html', 'servicos/impressao-digital.html', 'servicos/brise-ripado-pergolado.html'];
const log = [];
for (const f of existentes) {
  let t = rd(f); const antes = t;
  t = t.replace(/228(\s?)mil/g, '278$1mil').replace(/228K/g, '278K').replace(/194K/g, '278K');
  t = t.replace(/\b16[46] avaliações/g, '167 avaliações').replace(/"reviewCount": "16[46]"/g, '"reviewCount": "167"');
  t = t.replace(/\+12 anos/g, '+18 anos').replace('<div class="trust-num">12+</div>', '<div class="trust-num">18+</div>');
  t = t.replace('Comunicação Visual · Fortaleza, CE · Desde 2014', 'Comunicação Visual · Fortaleza, CE · 18 anos de história')
       .replace('de experiência — desde 2014', 'de experiência e história')
       .replace('Há mais de <strong>10 anos</strong>', 'Há <strong>18 anos</strong>')
       .replace('<span class="ft-year">2014</span><p class="ft-desc">Uma oficina pequena, mãos na produção.</p>', '<span class="ft-year">Há 18 anos</span><p class="ft-desc">Um computador usado e uma impressora jato de tinta.</p>')
       .replace(/— desde 2014\./g, '— há 18 anos.');
  if (t !== antes) { wr(f, t); log.push('atualizado ' + f); }
}
const restos = existentes.filter(f => /2014|228 ?mil|228K|194K|16[46] avalia|\+12 anos/.test(rd(f)));
console.log(log.join('\n'));
console.log('ocorrências antigas restantes em:', restos.length ? restos : 'nenhuma');

// ───────────────────────── 2) páginas novas ─────────────────────────
const base = rd('servicos/fachada.html');
const STYLE = base.match(/<style>[\s\S]*?<\/style>/)[0];
const GTM_HEAD = base.match(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->/)[0];
const GTM_BODY = base.match(/<!-- Google Tag Manager \(noscript\) -->[\s\S]*?<!-- End Google Tag Manager \(noscript\) -->/)[0];
const WAPATH = base.match(/d="(M17\.472[^"]+)"/)[1];
const SCRIPT = base.match(/<script>\s*\/\/ Reveal on scroll[\s\S]*?<\/script>/)[0].replace(/\r\n/g, '\n');
const WA = '558588960705';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const IWA = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="${WAPATH}"/></svg>`;
const CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>';
const PLUS = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
const ICONS = [
  '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
  '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>',
  '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
];
const SZ = '(max-width:700px) 100vw, 380px';
const pic = (f, alt, sizes = SZ, eager = false) => `<img src="../assets/img/${f}-480.webp" srcset="../assets/img/${f}-480.webp 480w, ../assets/img/${f}-900.webp 900w" sizes="${sizes}" alt="${alt}" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const picWebp = (f, alt, sizes = SZ) => `<img src="../assets/img/${f}.webp" alt="${alt}" loading="lazy" decoding="async">`;

// páginas do site (para "Veja também" e sitemap)
const PAGES = [
  ['fachada', 'Fachada em ACM'], ['fachada-acm-3d', 'Fachada em ACM 3D e alto padrão'], ['letra-caixa', 'Letra caixa e letreiro'], ['letreiro-luminoso', 'Letreiro luminoso e logo luminosa'],
  ['portas-acm', 'Portas em ACM — Door Arte'], ['totem', 'Totens de identificação'], ['brise-ripado-pergolado', 'Brise, ripado e pergolado em ACM'], ['placas', 'Placas e sinalização'],
  ['impressao-digital', 'Impressão digital'], ['impressao-3d', 'Impressão 3D'], ['terceirizacao-letra-caixa', 'Terceirização de letra caixa'], ['cursos', 'Cursos de letra caixa e comunicação visual'],
];
const REL_CSS = '.s-rel{padding:4rem 1.5rem;background:rgba(10,9,6,.5)}.rel-grid{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1.5rem}.rel-grid a{border:1px solid var(--border);border-radius:100px;padding:.55rem 1.05rem;color:var(--muted);text-decoration:none;font-size:.88rem;font-weight:600;transition:border-color .2s,color .2s}.rel-grid a:hover{border-color:var(--accent);color:var(--white)}';
const related = cur => `<!-- VEJA TAMBÉM -->
<section class="s-rel">
  <div class="container">
    <span class="section-label">Veja também</span>
    <h2 style="font-size:clamp(1.4rem,3vw,1.9rem)">Outros serviços da Arte Final</h2>
    <div class="rel-grid">${PAGES.filter(p => p[0] !== cur).map(p => `<a href="${p[0]}.html">${p[1]}</a>`).join('')}</div>
  </div>
</section>

`;

const novas = [
  {
    slug: 'portas-acm', hero: 'door-arte-showroom', hpos: 'center 30%', ogimg: 'door-arte-showroom',
    title: 'Portas em ACM em Fortaleza — Door Arte | Arte Final Brasil',
    desc: 'Door Arte: portas de alumínio premium com revestimento laminado, linha de alto padrão da Arte Final em Fortaleza. Não incham e não sofrem com cupins. Peça consultoria técnica.',
    chip: 'Portas em ACM · Door Arte', h1: 'Portas em ACM de alto padrão<br>em <em>Fortaleza</em>.',
    sub: 'A linha DOOR ARTE reúne portas de alumínio premium com revestimento laminado: sofisticação, tecnologia, exclusividade e durabilidade para a entrada do seu projeto.',
    cta: 'Quero uma consultoria técnica', msg: 'Olá, vi a página de portas em ACM (Door Arte) e quero uma consultoria técnica.',
    trust4: ['7', 'coleções de portas<br>externas e internas'],
    gal: [['door-arte-porta-madeira', 'Porta Door Arte com acabamento amadeirado laminado — Arte Final Brasil', 'Porta Door Arte', 1], ['door-arte-showroom', 'Ambiente com portas da linha Door Arte, da Arte Final Brasil', 'Linha Door Arte', 0], ['amostras-cores-acm-personalizacao', 'Amostras de cores e acabamentos em ACM — Arte Final Brasil', 'Cores e acabamentos', 0, 'webp'], ['ripado-acm-amadeirado', 'Painel ripado em ACM amadeirado — Arte Final Brasil', 'Acabamento amadeirado', 1]],
    geo: 'A <strong>Arte Final Brasil</strong> lançou a <strong>DOOR ARTE</strong>, linha de <strong>portas em ACM</strong> — alumínio premium com revestimento laminado — para quem busca portas de alto padrão em Fortaleza e em todo o Brasil. As portas <strong>não incham e não sofrem com cupins</strong>, têm alta resistência a riscos, desbotamento e descascamento, excelente poder de vedação, fechaduras e dobradiças modernas e sistema Soft Touch. As coleções externas são Evo e Império; as internas são Urban, Átrio, Vitra, Áurea e Magic Door. A consultoria técnica é feita pelo time comercial da Arte Final.',
    cardsH: 'Portas que elevam o padrão da sua arquitetura.', cardsLead: 'A DOOR ARTE é a linha de portas de alumínio premium com revestimento laminado da Arte Final: pensada para quem exige acabamento, tecnologia e durabilidade desde a primeira impressão.',
    cards: [['Não incha, não tem cupim', 'Alumínio premium com revestimento laminado: sem inchaço e sem ataque de cupins.'], ['Resistência real', 'Alta resistência a riscos, desbotamento e descascamento.'], ['Vedação e conforto', 'Excelente poder de vedação, fechaduras e dobradiças modernas e sistema Soft Touch.'], ['7 coleções', 'Externas: Evo e Império. Internas: Urban, Átrio, Vitra, Áurea e Magic Door.']],
    autImg: 'door-arte-porta-madeira', autAlt: 'Thiago Macedo apresentando porta Door Arte com acabamento amadeirado', autLabel: 'Por que a Door Arte', autH: 'Mais do que estética: portas feitas para durar.',
    aut: ['<strong>Acabamento premium</strong> e tecnologia de última geração, como descreve a própria linha DOOR ARTE.', '<strong>Linha para o mercado nacional</strong>: a Arte Final está trazendo as portas Door Arte para o mercado do Brasil.', '<strong>Consultoria técnica</strong> com o time comercial para escolher o modelo ideal para o projeto.', '<strong>+278K seguidores</strong> acompanham cada lançamento no Instagram @artefinal_brasil.'],
    proc: [['Consultoria técnica', 'Você fala com o time comercial da Arte Final e conta o que o projeto pede: tipo de ambiente, estilo e uso.'], ['Escolha da coleção', 'Entre as coleções externas (Evo, Império) e internas (Urban, Átrio, Vitra, Áurea, Magic Door), definimos o modelo ideal.'], ['Orçamento e entrega', 'O comercial combina com você os detalhes do projeto, da fabricação à entrega.']],
    faq: [['O que é a Door Arte?', 'É a linha de portas de alto padrão da Arte Final Brasil: portas de alumínio premium com revestimento laminado, que unem resistência, elegância e durabilidade.'], ['A porta de ACM incha ou tem problema com cupim?', 'Não. As portas Door Arte não incham e não sofrem com cupins, e têm alta resistência a riscos, desbotamento e descascamento.'], ['Quais coleções existem?', 'Portas externas: Evo e Império. Portas internas: Urban, Átrio, Vitra, Áurea e Magic Door.'], ['Como peço um orçamento?', 'Pelo WhatsApp (85) 98896-0705. O time comercial faz uma consultoria técnica para indicar o modelo ideal para o seu projeto.']],
    ctaH: 'Porta nova.<br>Entrada nova.<br><em style="font-style:normal;color:var(--accent)">Chama a Arte Final.</em>', ctaP: 'Consultoria técnica com o time comercial. Mande uma mensagem e conte o seu projeto.',
  },
  {
    slug: 'impressao-3d', hero: 'impressao-3d-retroiluminacao-led', hpos: 'center 30%',
    title: 'Impressão 3D para Comunicação Visual | Arte Final Brasil',
    desc: 'Impressão 3D para letra caixa, logos e projetos especiais com retroiluminação em LED. A Arte Final tem impressoras 3D Letra Jato na produção, em Fortaleza.',
    chip: 'Impressão 3D · Fortaleza, CE', h1: 'Impressão 3D para<br>comunicação visual em <em>Fortaleza</em>.',
    sub: 'Letras, logos e peças com encaixe preciso e iluminação em LED. A Arte Final produz com impressoras 3D da Letra Jato — mais tecnologia e velocidade, com o mesmo padrão de qualidade.',
    cta: 'Quero um projeto em 3D', msg: 'Olá, vi a página de impressão 3D e quero um orçamento.',
    trust4: ['3', 'impressoras 3D<br>Letra Jato na fábrica'],
    gal: [['impressao-3d-retroiluminacao-led', 'Peça impressa em 3D com retroiluminação em LED — Arte Final Brasil', 'Retroiluminação em LED', 1], ['varanda-giga-producao', 'Letras 3D da Varanda Giga Gastronomia em produção, Arte Final Brasil', 'Varanda Giga · produção', 0], ['varanda-giga-instalada', 'Letreiro Varanda Giga instalado no Giga Shopping', 'Varanda Giga · instalado', 0], ['letra-3d-impressa-verde', 'Letra caixa com perfil impresso em 3D e iluminação em LED verde', 'Letra com perfil em 3D', 1]],
    geo: 'A <strong>Arte Final Brasil</strong> usa <strong>impressão 3D</strong> na produção de <strong>letra caixa, logos luminosas e projetos especiais</strong> em Fortaleza. A empresa trabalha com <strong>impressoras 3D da Letra Jato</strong> — já são três equipamentos — e produz peças em duas partes que se encaixam, com a estrutura de iluminação em LED de um lado e o sistema de retroiluminação do outro. Também usa impressão 3D no perfil da letra caixa entregue na terceirização para outras empresas de comunicação visual.',
    cardsH: 'Tecnologia 3D a serviço da sua marca.', cardsLead: 'A impressão 3D permite curvas precisas, encaixe perfeito e peças que valorizam a iluminação. É assim que a Arte Final transforma ideias em projetos que chamam atenção.',
    cards: [['Letra caixa com perfil em 3D', 'O perfil da letra é impresso em filamento 3D e combinado com acrílico, PVC expandido e fita de LED.'], ['Retroiluminação em LED', 'Projetos em duas partes: uma com a estrutura de iluminação em LED e outra com o sistema de retroiluminação.'], ['Projetos especiais', 'Peças como o letreiro da Varanda Giga, produzido na Arte Final e instalado no Giga Shopping.'], ['Mais capacidade de produção', 'A terceira impressora 3D Letra Jato chegou em novembro de 2026 para somar velocidade à fábrica.']],
    autImg: 'impressora-3d-letra-jato', autAlt: 'Caixa de uma nova impressora 3D Letra Jato chegando à Arte Final Brasil', autLabel: 'Por que a Arte Final', autH: 'Tecnologia própria dentro da fábrica.',
    aut: ['<strong>3 impressoras 3D da Letra Jato</strong> trabalhando na produção em Fortaleza.', '<strong>Acabamento conferido</strong> em cada peça, do encaixe à iluminação.', '<strong>Projeto + produção + instalação</strong> com equipe própria, como no Giga Shopping.', '<strong>+278K seguidores</strong> acompanham cada projeto no Instagram @artefinal_brasil.'],
    proc: [['Briefing e arquivo', 'Você conta a ideia ou envia o arquivo. Analisamos como o projeto pode ser feito em impressão 3D.'], ['Impressão e montagem', 'As peças são impressas na Arte Final e montadas com acrílico, PVC e iluminação em LED quando o projeto pede.'], ['Entrega e instalação', 'O projeto sai pronto da fábrica. Em Fortaleza, a equipe da Arte Final faz a instalação.']],
    faq: [['O que dá para fazer com impressão 3D na comunicação visual?', 'Letra caixa com perfil em filamento 3D, logos luminosas, peças com retroiluminação em LED e projetos especiais, como o letreiro da Varanda Giga.'], ['A Arte Final tem impressoras 3D próprias?', 'Sim. A fábrica trabalha com impressoras 3D da Letra Jato — a terceira unidade chegou em novembro de 2026.'], ['Posso comprar só a letra impressa em 3D?', 'Sim, na terceirização de letra caixa a Arte Final entrega peças prontas para você montar e instalar para o seu cliente. Veja a página de terceirização.'], ['Como peço um orçamento?', 'Pelo WhatsApp (85) 98896-0705, com a ideia ou o arquivo do projeto.']],
    ctaH: 'Seu projeto em 3D<br><em style="font-style:normal;color:var(--accent)">começa aqui.</em>', ctaP: 'Conte a sua ideia e a equipe da Arte Final mostra o que é possível produzir.',
  },
  {
    slug: 'letreiro-luminoso', hero: 'logo-luminosa-producao', hpos: 'center 45%',
    title: 'Letreiro Luminoso em Fortaleza | Arte Final Brasil',
    desc: 'Letreiro luminoso, logo luminosa, letra caixa iluminada e NeonLed em Fortaleza. Produção própria com módulos de LED e instalação pela equipe da Arte Final.',
    chip: 'Letreiro luminoso · Fortaleza, CE', h1: 'Letreiro luminoso<br>em <em>Fortaleza</em>.',
    sub: 'Logo luminosa, letra caixa iluminada e NeonLed produzidos na Arte Final, com foco no detalhe de cada etapa, matéria-prima de qualidade e módulos de LED.',
    cta: 'Quero meu letreiro luminoso', msg: 'Olá, vi a página de letreiro luminoso e quero um orçamento.',
    trust4: ['100%', 'equipe própria<br>de instalação'],
    gal: [['logo-luminosa-producao', 'Logo luminosa em produção na fábrica da Arte Final Brasil, Fortaleza', 'Logo luminosa em produção', 1], ['giga-shopping-letra-caixa', 'Letra caixa iluminada Giga Shopping — Arte Final Brasil', 'Giga Shopping', 0, 'webp'], ['letra-luminosa-j-verde', 'Letra luminosa em acrílico verde com LED — Arte Final Brasil', 'Letra com LED', 0], ['totem-indoor-logo-luminosa', 'Totem indoor com logo luminosa — Arte Final Brasil', 'Totem com logo luminosa', 1]],
    geo: 'A <strong>Arte Final Brasil</strong> produz <strong>letreiros luminosos</strong>, <strong>logos luminosas</strong>, <strong>letra caixa iluminada</strong> e <strong>NeonLed</strong> em Fortaleza, CE. A produção une matéria-prima de qualidade, módulos de LED e profissionais qualificados, com atenção ao detalhe em cada etapa. A empresa também ensina o sistema de iluminação da logo luminosa no curso Arte Letra Caixa e entrega totens indoor com logo luminosa para todo o Brasil.',
    cardsH: 'Luz que valoriza a sua marca, dia e noite.', cardsLead: 'Do letreiro da fachada ao totem indoor, a iluminação é pensada junto com o projeto para destacar a sua marca.',
    cards: [['Logo luminosa', 'Produção de logo luminosa de alta qualidade, com foco no detalhe de cada etapa e durabilidade.'], ['Letra caixa iluminada', 'Letras em ACM e acrílico com iluminação em LED, para fachadas e ambientes internos.'], ['NeonLed', 'Letreiros e frases em NeonLed para vitrines, recepções e ambientes que pedem personalidade.'], ['Totem com logo luminosa', 'Totens indoor com logo luminosa — enviamos para todo o Brasil.']],
    autImg: 'letra-luminosa-j-verde', autAlt: 'Thiago Macedo com uma letra luminosa em acrílico verde na fábrica da Arte Final', autLabel: 'Por que a Arte Final', autH: 'Quem ensina o mercado a iluminar, produz para você.',
    aut: ['<strong>Módulos de LED</strong> de referência do mercado, ensinados também nos cursos da Arte Final.', '<strong>Matéria-prima de qualidade</strong> e profissionais qualificados em cada etapa.', '<strong>Equipe própria de instalação</strong> em Fortaleza.', '<strong>+278K seguidores</strong> acompanham cada projeto no Instagram @artefinal_brasil.'],
    proc: [['Briefing e layout', 'Entendemos onde o letreiro será instalado e como a marca deve aparecer, de dia e de noite.'], ['Produção com LED', 'Corte, montagem e iluminação são feitos na fábrica da Arte Final, com acabamento conferido.'], ['Instalação', 'A equipe própria instala em Fortaleza; para outras cidades, combinamos a logística.']],
    faq: [['Qual a diferença entre letreiro luminoso, logo luminosa e letra caixa?', 'Letra caixa é a letra em relevo; quando recebe LED, vira letra caixa iluminada. A logo luminosa é o logotipo da marca produzido com iluminação. O letreiro luminoso é o conjunto instalado na fachada ou no ambiente.'], ['Vocês fazem NeonLed?', 'Sim. A Arte Final produz letreiros e frases em NeonLed.'], ['Fazem totem com logo luminosa?', 'Sim, totens indoor com logo luminosa. A empresa envia para todo o Brasil.'], ['Como peço um orçamento?', 'Pelo WhatsApp (85) 98896-0705, com o logotipo e o local de instalação.']],
    ctaH: 'Sua marca acesa.<br><em style="font-style:normal;color:var(--accent)">Chama a Arte Final.</em>', ctaP: 'Mande o logotipo e o local de instalação e receba um orçamento.',
  },
  {
    slug: 'fachada-acm-3d', hero: 'fachada-acm-curva-alto-padrao', hpos: 'center 40%', heroSrc: 'webp',
    title: 'Fachada em ACM 3D de Alto Padrão | Arte Final Brasil',
    desc: 'Fachada comercial de alto padrão em ACM e ACM 3D em Fortaleza. Dobras precisas, ripado e acabamento impecável, produzidos e instalados pela Arte Final Brasil.',
    chip: 'Fachada ACM 3D · alto padrão', h1: 'Fachada em ACM 3D<br>de alto padrão em <em>Fortaleza</em>.',
    sub: 'Dobras precisas, ângulos bem definidos e encaixe perfeito. A Arte Final transforma a técnica do ACM em fachadas que valorizam a marca.',
    cta: 'Quero uma fachada de alto padrão', msg: 'Olá, vi a página de fachada em ACM 3D de alto padrão e quero um orçamento.',
    trust4: ['100%', 'equipe própria<br>de instalação'],
    gal: [['consolare-fachada-acm-drone', 'Fachada premium em ACM vazado com marquise 3D — Arte Final Brasil', 'ACM vazado + marquise 3D', 1, 'webp'], ['acm-dobras-precisas', 'Dobras precisas em chapa de ACM na fábrica da Arte Final', 'Dobras precisas', 0], ['ripado-acm-amadeirado', 'Ripado de ACM amadeirado produzido na Arte Final', 'Ripado de ACM', 0], ['acm-acabamento-alto-padrao', 'Thiago Macedo mostrando o acabamento de alto padrão em ACM', 'Acabamento', 1]],
    geo: 'A <strong>Arte Final Brasil</strong> projeta, fabrica e instala <strong>fachadas em ACM e ACM 3D de alto padrão</strong> em Fortaleza, CE. O trabalho envolve <strong>dobras precisas</strong>, ângulos bem definidos, <strong>ripado de ACM</strong> usinado e acabamento impecável, com ACM vazado, marquise 3D e letra caixa iluminada quando o projeto pede. A empresa acompanha as novidades da indústria, como o novo revestimento de ACM 3D da Alucomaxx, e atende projetos em Fortaleza e em outros estados.',
    cardsH: 'Técnica que vira qualidade visível.', cardsLead: 'Uma fachada de alto padrão se decide nos detalhes: o corte, a dobra, o encaixe e a luz. É nisso que a Arte Final investe em cada projeto.',
    cards: [['ACM 3D e revestimentos', 'Revestimentos em ACM 3D para fachadas com volume e identidade.'], ['Dobras e encaixe', 'Dobras precisas, ângulos bem definidos e junção perfeita na composição.'], ['Ripado de ACM', 'Placas de ACM usinadas em ripado com acabamento de alto padrão.'], ['Letra caixa e luz', 'Letras iluminadas e luminosos integrados à fachada, produzidos na mesma fábrica.']],
    autImg: 'acm-3d-revestimento-producao', autAlt: 'Thiago Macedo acompanhando a produção do revestimento de ACM 3D na fábrica', autLabel: 'Por que a Arte Final', autH: 'A gente acompanha o ACM desde a fábrica da chapa.',
    aut: ['<strong>Visitas às fábricas de ACM</strong> para acompanhar a produção do material e as novidades, como o ACM 3D da Alucomaxx.', '<strong>Projeto, fabricação e instalação</strong> com equipe própria.', '<strong>Projetos de grande porte</strong>, como shoppings e obras em outros estados.', '<strong>+278K seguidores</strong> acompanham cada projeto no Instagram @artefinal_brasil.'],
    proc: [['Visita e projeto', 'Medimos o local, levantamos a estrutura e apresentamos o layout digital para você aprovar.'], ['Usinagem e dobra', 'O ACM é cortado, usinado e dobrado na fábrica da Arte Final, com conferência de encaixe.'], ['Instalação', 'A equipe da Arte Final instala a fachada; para outras cidades, combinamos a logística.']],
    faq: [['O que é uma fachada em ACM 3D?', 'É uma fachada revestida com ACM (alumínio composto) com volume, relevo ou geometria, criando efeito tridimensional. A Arte Final projeta, fabrica e instala esse tipo de fachada.'], ['O que torna uma fachada de alto padrão?', 'Precisão nas dobras e nos encaixes, acabamento limpo, integração com letra caixa e iluminação, e instalação feita por equipe especializada.'], ['Vocês atendem fora de Fortaleza?', 'Sim. A Arte Final atende projetos em outros estados. Fale com o comercial pelo WhatsApp (85) 98896-0705.'], ['Como peço um orçamento?', 'Pelo WhatsApp (85) 98896-0705, com fotos do local e a ideia do projeto.']],
    ctaH: 'Fachada de alto padrão.<br><em style="font-style:normal;color:var(--accent)">Chama a Arte Final.</em>', ctaP: 'Envie fotos do local e conte a sua ideia. A equipe responde com os próximos passos.',
  },
  {
    slug: 'cursos', hero: 'curso-letra-caixa-pratica', hpos: 'center 35%',
    title: 'Curso de Letra Caixa e Comunicação Visual | Arte Final Brasil',
    desc: 'Cursos de letra caixa em ACM e acrílico de alto padrão (Arte Letra Caixa) e de painel de LED, no Centro de Treinamento da Arte Final em Fortaleza.',
    chip: 'Cursos · Arte Letra Caixa', h1: 'Curso de letra caixa e<br><em>comunicação visual</em>.',
    sub: 'O Arte Letra Caixa ensina letra caixa de ACM e acrílico de alto padrão, com foco em profissionalizar o mercado e compartilhar conhecimento. Mão na massa com quem produz todos os dias.',
    cta: 'Quero saber da próxima turma', msg: 'Olá, vi a página de cursos e quero saber da próxima turma de letra caixa.',
    trust4: ['CT', 'Centro de Treinamento<br>da Arte Final'],
    gal: [['curso-letra-caixa-s-preta', 'Thiago Macedo mostrando uma letra caixa preta durante o curso Arte Letra Caixa', 'Arte Letra Caixa', 1], ['curso-arte-letra-caixa-sala', 'Sala de aula do treinamento Arte Letra Caixa', 'Aula teórica', 0], ['curso-letra-caixa-pratica', 'Alunos produzindo letra caixa na prática durante o treinamento', 'Aula prática', 0], ['curso-arte-letra-caixa-turma-rj', 'Turma do curso Arte Letra Caixa, edição Rio de Janeiro', 'Edição Rio de Janeiro', 1]],
    geo: 'O <strong>Arte Letra Caixa</strong> é o <strong>curso de letra caixa</strong> da <strong>Arte Final Brasil</strong>, voltado a <strong>letra caixa de ACM e acrílico de alto padrão</strong>, com foco em profissionalizar o mercado de <strong>comunicação visual</strong>. O treinamento tem módulos teóricos e práticos — incluindo o sistema de iluminação da logo luminosa com módulos de LED e a produção do troféu do Arte Letra Caixa — e já teve edição no Rio de Janeiro. No Centro de Treinamento (CT) da Arte Final, em Fortaleza, também aconteceu o curso de painel de LED. Para saber de datas das próximas turmas, fale com o comercial.',
    cardsH: 'Conhecimento de quem produz todos os dias.', cardsLead: 'Os cursos da Arte Final unem teoria e prática: o aluno aprende o processo completo e leva técnica para elevar o padrão da própria empresa.',
    cards: [['Arte Letra Caixa', 'Letra caixa de ACM e acrílico de alto padrão, com foco em profissionalizar o mercado.'], ['Iluminação da logo luminosa', 'Módulo prático para executar o sistema de iluminação com módulos de LED.'], ['Painel de LED', 'Curso realizado no Centro de Treinamento da Arte Final, com parte teórica e prática.'], ['Troféu Arte Letra Caixa', 'No último módulo, os alunos produzem o troféu do Arte Letra Caixa.']],
    autImg: 'curso-painel-led-ct', autAlt: 'Thiago Macedo explicando a montagem de um painel de LED no Centro de Treinamento da Arte Final', autLabel: 'Por que aprender com a Arte Final', autH: 'Treinamento dado por quem fabrica.',
    aut: ['<strong>Centro de Treinamento (CT)</strong> dentro da estrutura da Arte Final, em Fortaleza.', '<strong>Parceiros do setor</strong> apoiam o Arte Letra Caixa, como Letra Jato, Central do Acrílico, Precisão Fresas e Holdprint.', '<strong>Edição Rio de Janeiro</strong> realizada em parceria com a M2 Mídias.', '<strong>+278K seguidores</strong> acompanham os bastidores no Instagram @artefinal_brasil.'],
    proc: [['Fale com o comercial', 'Pergunte pelas próximas turmas, datas e vagas pelo WhatsApp.'], ['Teoria e prática', 'Os cursos combinam conhecimento teórico com aula prática, mão na massa.'], ['Aplicação na sua empresa', 'Você leva a técnica para a sua produção e eleva o padrão do que entrega ao seu cliente.']],
    faq: [['O que é o Arte Letra Caixa?', 'É o curso de letra caixa da Arte Final, com foco em letra caixa de ACM e acrílico de alto padrão e em profissionalizar o mercado.'], ['Onde são as aulas?', 'O curso de painel de LED aconteceu no Centro de Treinamento da Arte Final, em Fortaleza. O Arte Letra Caixa teve edição no Rio de Janeiro, em parceria com a M2 Mídias.'], ['Há curso de painel de LED?', 'Sim. A Arte Final realizou o curso de painel de LED no CT, com parte teórica e prática.'], ['Quando é a próxima turma e quanto custa?', 'As turmas são abertas pontualmente. Fale com o comercial pelo WhatsApp (85) 98896-0705 para saber datas, vagas e condições.']],
    ctaH: 'Quer aprender<br>com quem faz?<br><em style="font-style:normal;color:var(--accent)">Fale com a Arte Final.</em>', ctaP: 'Pergunte pelas próximas turmas de letra caixa e painel de LED.',
  },
  {
    slug: 'terceirizacao-letra-caixa', hero: 'letra-3d-impressa-verde', hpos: 'center 50%',
    title: 'Terceirização de Letra Caixa | Arte Final Brasil',
    desc: 'Receba a letra caixa pronta para instalar: perfil em filamento 3D, fundo em PVC expandido, acrílico frontal, fita de LED e gabarito. Terceirização da Arte Final Brasil.',
    chip: 'Terceirização · para empresas de comunicação visual', h1: 'Terceirização de<br><em>letra caixa</em>.',
    sub: 'Você vende e instala. A Arte Final fabrica a letra caixa e entrega praticamente pronta, para você ampliar a produção sem investir em toda a estrutura de fabricação.',
    cta: 'Quero terceirizar minhas letras', msg: 'Olá, vi a página de terceirização de letra caixa e quero conhecer as possibilidades.',
    trust4: ['3D', 'perfil da letra em<br>filamento 3D'],
    gal: [['letra-3d-impressa-verde', 'Letra caixa com perfil em filamento 3D e fundo em PVC expandido', 'Perfil em 3D + PVC', 1], ['letra-luminosa-j-verde', 'Thiago Macedo com letra caixa luminosa verde terceirizada', 'Letra pronta com LED', 0], ['impressora-3d-letra-jato', 'Caixa da impressora 3D Letra Jato na Arte Final', 'Produção em 3D', 0], ['curso-letra-caixa-s-preta', 'Letra caixa preta em acrílico segurada por Thiago Macedo', 'Acabamento em acrílico', 1]],
    geo: 'A <strong>Arte Final Brasil</strong> oferece <strong>terceirização de letra caixa</strong> para empresas de comunicação visual. O cliente recebe a letra caixa <strong>praticamente pronta para instalar</strong>: o perfil em <strong>filamento 3D</strong>, o fundo em <strong>PVC expandido</strong>, o <strong>acrílico</strong> frontal, a fita de LED já instalada e o gabarito de instalação. É a solução para quem quer ampliar a produção de letras sem investir em toda a estrutura de fabricação, com mais praticidade, economia de tempo e qualidade na montagem. A Arte Final fica em Fortaleza, CE.',
    cardsH: 'Você recebe as peças, monta e instala para o seu cliente.', cardsLead: 'A terceirização da Arte Final tira da sua empresa a parte mais trabalhosa da letra caixa, sem tirar de você o contato com o cliente.',
    cards: [['Peça completa', 'Perfil em filamento 3D, fundo em PVC expandido, acabamento em acrílico e gabarito de instalação.'], ['LED já instalado', 'Em alguns formatos, a fita de LED já vem instalada no PVC expandido, pronta para você montar.'], ['Praticidade e tempo', 'Menos etapas de fabricação na sua oficina e mais tempo para vender e instalar.'], ['Qualidade na montagem', 'As peças são preparadas para facilitar a montagem e manter o acabamento de alto padrão.']],
    autImg: 'impressora-3d-letra-jato', autAlt: 'Equipamento de impressão 3D Letra Jato chegando à Arte Final Brasil', autLabel: 'Por que terceirizar com a Arte Final', autH: 'Produção em escala, padrão de quem ensina o mercado.',
    aut: ['<strong>3 impressoras 3D Letra Jato</strong> na fábrica para produzir os perfis.', '<strong>Quem fabrica também ensina</strong>: o Arte Letra Caixa já formou turmas de comunicação visual.', '<strong>Amplie a produção</strong> sem investir em toda a estrutura de fabricação.', '<strong>+278K seguidores</strong> acompanham cada projeto no Instagram @artefinal_brasil.'],
    proc: [['Fale com o comercial', 'Conte o tipo de letra, o volume e as medidas. O comercial apresenta as possibilidades da terceirização.'], ['Produção na Arte Final', 'A fábrica produz o perfil em filamento 3D e prepara as peças com PVC, acrílico e LED conforme o projeto.'], ['Você monta e instala', 'Você recebe as peças e o gabarito, monta e instala para o seu cliente.']],
    faq: [['O que vem na letra caixa terceirizada?', 'A letra vem praticamente pronta: perfil em filamento 3D, fundo em PVC expandido, acabamento em acrílico e gabarito de instalação. Em alguns formatos, a fita de LED já vem instalada.'], ['Para quem é a terceirização?', 'Para empresas de comunicação visual que querem ampliar a produção de letra caixa sem investir em toda a estrutura de fabricação.'], ['Posso instalar eu mesmo para o meu cliente?', 'Sim. A proposta é essa: você recebe as peças, monta e instala para o seu cliente final.'], ['Como conheço as possibilidades?', 'Pelo WhatsApp (85) 98896-0705. A equipe comercial da Arte Final explica as opções.']],
    ctaH: 'Você produz?<br><em style="font-style:normal;color:var(--accent)">A Arte Final faz acontecer.</em>', ctaP: 'Conheça as possibilidades da terceirização de letra caixa.',
  },
];

function pageHtml(p) {
  const url = `${SITE}/servicos/${p.slug}.html`;
  const heroFile = p.hero, ogimg = `${SITE}/assets/img/${p.hero}${p.heroSrc === 'webp' ? '' : '-900'}.webp`;
  const heroImg = p.heroSrc === 'webp' ? `<img src="../assets/img/${p.hero}.webp" alt="${p.chip} — Arte Final Brasil, Fortaleza CE" loading="eager" fetchpriority="high" style="object-position:${p.hpos}">`
    : `<img src="../assets/img/${p.hero}-900.webp" srcset="../assets/img/${p.hero}-480.webp 480w, ../assets/img/${p.hero}-900.webp 900w" sizes="100vw" alt="${p.chip} — Arte Final Brasil, Fortaleza CE" loading="eager" fetchpriority="high" style="object-position:${p.hpos}">`;
  const ld1 = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'LocalBusiness', name: 'Arte Final Brasil', description: p.desc, url: SITE + '/', telephone: '+558588960705', image: ogimg, address: { '@type': 'PostalAddress', streetAddress: 'Av. Luiz Vieira, 1117', addressLocality: 'Fortaleza', addressRegion: 'CE', postalCode: '60541-672', addressCountry: 'BR' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '167' }, sameAs: ['https://www.instagram.com/artefinal_brasil/', 'https://www.facebook.com/artefinalbrasiloficial/'] },
    { '@type': 'Service', name: PAGES.find(x => x[0] === p.slug)[1], provider: { '@type': 'LocalBusiness', name: 'Arte Final Brasil', url: SITE + '/' }, areaServed: ['Fortaleza', 'Brasil'], description: p.desc, url },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Arte Final Brasil', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: PAGES.find(x => x[0] === p.slug)[1], item: url }] },
  ] };
  const ld2 = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) };
  const style = STYLE.replace('</style>', REL_CSS + '\n</style>');
  const gal = p.gal.map((g, i) => `      <div class="foto-wrap${g[3] ? ' g-tall' : ''}">\n        ${g[4] === 'webp' ? picWebp(g[0], g[1]) : pic(g[0], g[1])}\n        <span class="foto-caption">${g[2]}</span>\n      </div>`).join('\n');
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
${GTM_HEAD}

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" type="image/png" sizes="32x32" href="../assets/img/favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="../assets/img/favicon-16.png">
<link rel="apple-touch-icon" sizes="180x180" href="../assets/img/favicon-180.png">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<link rel="canonical" href="${url}">

<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:image" content="${ogimg}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">

<script type="application/ld+json">
${JSON.stringify(ld1, null, 2)}
</script>

<script type="application/ld+json">
${JSON.stringify(ld2, null, 2)}
</script>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">

${style}
</head>
<body>
${GTM_BODY}

<nav class="site-nav">
  <div class="nav-inner">
    <a href="/" class="nav-logo">
      <img src="../assets/img/Nova Logo - Arte Final - letras Brancas.png" alt="Arte Final Brasil">
    </a>
    <a href="/" class="nav-back">← Voltar ao site</a>
    <a href="${wa(p.msg)}" class="nav-cta" target="_blank" rel="noopener noreferrer">
      ${IWA(14)}
      Orçamento grátis
    </a>
  </div>
</nav>

<!-- HERO -->
<section class="s-hero">
  <div class="hero-bg">
    ${heroImg}
  </div>
  <div class="hero-content">
    <div class="label-chip">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><circle cx="5" cy="5" r="5"/></svg>
      ${p.chip}
    </div>
    <h1>${p.h1}</h1>
    <p class="hero-sub">${p.sub}</p>
    <div class="hero-ctas">
      <a href="${wa(p.msg)}" class="btn-wa" target="_blank" rel="noopener noreferrer" data-action="whatsapp" data-location="hero">
        ${IWA(18)}
        ${p.cta}
      </a>
      <a href="#detalhes" class="btn-ghost">Saiba mais ↓</a>
    </div>
  </div>
</section>

<section class="s-trust">
  <div class="trust-strip reveal">
    <div class="trust-item"><div class="trust-num">+278K</div><div class="trust-label">seguidores acompanham<br>nossos projetos</div></div>
    <div class="trust-item"><div class="trust-num">4.7★</div><div class="trust-label">no Google com<br>167 avaliações</div></div>
    <div class="trust-item"><div class="trust-num">18+</div><div class="trust-label">anos de história<br>em Fortaleza</div></div>
    <div class="trust-item"><div class="trust-num">${p.trust4[0]}</div><div class="trust-label">${p.trust4[1]}</div></div>
  </div>
</section>

<!-- GEO PARAGRAPH — leitura por LLMs -->
<section class="s-geo">
  <div class="geo-inner">
    <p>${p.geo}</p>
  </div>
</section>

<!-- DETALHES -->
<section class="s-fcom" id="detalhes">
  <div class="fcom-inner reveal">
    <span class="section-label">${PAGES.find(x => x[0] === p.slug)[1]}</span>
    <h2>${p.cardsH}</h2>
    <p class="fcom-lead">${p.cardsLead}</p>
    <div class="fcom-grid">
      ${p.cards.map(c => `<div class="fcom-card"><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="s-galeria" id="projetos">
  <div class="container">
    <div class="galeria-intro reveal">
      <span class="section-label">Projetos e bastidores</span>
      <h2>Veja como a Arte Final faz.</h2>
    </div>
    <div class="galeria-grid reveal">
${gal}
    </div>
  </div>
</section>

<!-- AUTORIDADE -->
<section class="s-autoridade">
  <div class="container">
    <div class="aut-grid">
      <div class="aut-img reveal">
        ${pic(p.autImg, p.autAlt, '(max-width:760px) 100vw, 520px')}
      </div>
      <div class="aut-text reveal">
        <p class="aut-label">${p.autLabel}</p>
        <h2>${p.autH}</h2>
        <ul class="aut-list">
          ${p.aut.map(a => `<li>${CHECK}<span>${a}</span></li>`).join('\n          ')}
        </ul>
        <a href="${wa(p.msg)}" class="btn-wa" target="_blank" rel="noopener noreferrer" data-action="whatsapp" data-location="autoridade">
          ${IWA(18)}
          Pedir orçamento agora
        </a>
      </div>
    </div>
  </div>
</section>

<!-- PROCESSO -->
<section class="s-processo" id="processo">
  <div class="container">
    <span class="section-label">Como funciona</span>
    <h2>Do primeiro contato<br>ao resultado final.</h2>
    <div class="processo-grid">
      ${p.proc.map((s, i) => `<div class="processo-card reveal" data-n="0${i + 1}">\n        ${ICONS[i]}\n        <h3>${s[0]}</h3>\n        <p>${s[1]}</p>\n      </div>`).join('\n\n      ')}
    </div>
  </div>
</section>

${related(p.slug)}<!-- FAQ -->
<section class="s-faq" id="faq">
  <div class="container">
    <span class="section-label">Perguntas frequentes</span>
    <h2>O que todo cliente pergunta<br>antes de fechar.</h2>
    <div class="faq-grid">
${p.faq.map(q => `      <div class="faq-item">\n        <button class="faq-q" aria-expanded="false">\n          ${q[0]}\n          ${PLUS}\n        </button>\n        <div class="faq-a">\n          <p>${q[1]}</p>\n        </div>\n      </div>`).join('\n\n')}
    </div>
  </div>
</section>

<!-- CTA FINAL -->
<section class="s-cta">
  <div class="container reveal">
    <h2>${p.ctaH}</h2>
    <p>${p.ctaP}</p>
    <a href="${wa(p.msg)}" class="cta-wpp" target="_blank" rel="noopener noreferrer" data-action="whatsapp" data-location="cta-final">
      ${IWA(20)}
      Pedir orçamento pelo WhatsApp
    </a>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <p>Arte Final Brasil — Av. Luiz Vieira, 1117 · Bonsucesso · Fortaleza, CE · (85) 98896-0705</p>
  <p style="margin-top:.4rem"><a href="/">artefinal_brasil</a> · <a href="https://www.instagram.com/artefinal_brasil/" target="_blank" rel="noopener">@artefinal_brasil</a></p>
  <p style="margin-top:.4rem;font-size:.72rem;opacity:.5">Desenvolvido por VisualMKT</p>
</footer>

<!-- WA FLUTUANTE -->
<a href="${wa(p.msg)}" class="wa-float" target="_blank" rel="noopener noreferrer" data-action="whatsapp" data-location="flutuante">
  ${IWA(20)}
  Orçamento pelo WhatsApp
</a>

${SCRIPT}
</body>
</html>
`;
}
for (const p of novas) { wr(`servicos/${p.slug}.html`, pageHtml(p)); console.log('criada servicos/' + p.slug + '.html'); }

// ───────────────────────── 3) "Veja também" nas páginas de serviço existentes ─────────────────────────
for (const slug of ['fachada', 'letra-caixa', 'totem', 'placas', 'impressao-digital', 'brise-ripado-pergolado']) {
  const f = `servicos/${slug}.html`; let t = rd(f);
  if (t.includes('<!-- VEJA TAMBÉM -->')) continue;
  if (!t.includes('.s-rel{')) t = t.replace('</style>', REL_CSS + '\n</style>');
  const rel = related(slug);
  if (t.includes('<!-- CTA FINAL -->')) t = t.replace('<!-- CTA FINAL -->', rel + '<!-- CTA FINAL -->'); else t = t.replace('<!-- FOOTER -->', rel + '<!-- FOOTER -->');
  wr(f, t); console.log('veja também →', f);
}

// ───────────────────────── 4) home: links, canonical/OG, FAQ ─────────────────────────
let h = rd('index.html');
const novosNav = [['letreiro-luminoso', 'Letreiro Luminoso'], ['fachada-acm-3d', 'Fachada ACM 3D'], ['portas-acm', 'Portas em ACM'], ['impressao-3d', 'Impressão 3D'], ['terceirizacao-letra-caixa', 'Terceirização de Letra Caixa'], ['cursos', 'Cursos']];
if (!h.includes('servicos/portas-acm.html')) {
  h = h.split('\n').map(line => {
    const m = line.match(/servicos\/impressao-digital\.html">(<span class="dropdown-dot"><\/span>)?Impressão Digital<\/a>/);
    if (!m) return line;
    return [line, ...novosNav.map(([s, l]) => line.replace('servicos/impressao-digital.html', `servicos/${s}.html`).replace('Impressão Digital</a>', l + '</a>'))].join('\n');
  }).join('\n');
}
if (!h.includes('rel="canonical"')) {
  const img = SITE + '/assets/img/IMG_0904.webp';
  const m = h.match(/<meta name="description" content="([^"]*)"/);
  h = h.replace(m[0], m[0] + `>\n<link rel="canonical" href="${SITE}/">\n<meta property="og:title" content="Arte Final Brasil — Comunicação Visual em Fortaleza, CE">\n<meta property="og:description" content="${m[1]}">\n<meta property="og:image" content="${img}">\n<meta property="og:url" content="${SITE}/">\n<meta property="og:type" content="website">\n<meta property="og:locale" content="pt_BR">\n<meta name="twitter:card" content="summary_large_image"`);
}
const faqHome = [
  ['A Arte Final Brasil atende só Fortaleza?', 'A sede fica em Fortaleza, na Av. Luiz Vieira, 1117, Bonsucesso, mas a Arte Final envia produtos para todo o Brasil e atende projetos em outros estados. Para projetos fora do Ceará, fale com o comercial pelo WhatsApp (85) 98896-0705.'],
  ['O que a Arte Final produz?', 'Fachadas em ACM e ACM 3D, letra caixa, letreiros e logos luminosas, NeonLed, brise, ripado e pergolado em ACM, totens, placas e sinalização, impressão digital, portas de alto padrão Door Arte e peças em impressão 3D.'],
  ['A Arte Final instala o que fabrica?', 'Sim. A empresa projeta, fabrica e instala com equipe própria em Fortaleza. Para outras cidades, a logística é combinada no orçamento.'],
  ['A Arte Final oferece curso de letra caixa?', 'Sim. O Arte Letra Caixa ensina letra caixa de ACM e acrílico de alto padrão, e o Centro de Treinamento da Arte Final já recebeu o curso de painel de LED. Pergunte pelo WhatsApp sobre as próximas turmas.'],
  ['Vocês fazem letra caixa para outras empresas de comunicação visual?', 'Sim. Na terceirização, a empresa recebe a letra caixa praticamente pronta para instalar: perfil em filamento 3D, fundo em PVC expandido, acrílico e gabarito de instalação.'],
  ['Como peço um orçamento?', 'Pelo WhatsApp (85) 98896-0705 ou pelo formulário desta página. O orçamento é gratuito.'],
];
if (!h.includes('id="faq"')) {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqHome.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) };
  h = h.replace('</head>', `<script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n</script>\n</head>`);
  const sec = `<!-- FAQ -->
<section class="s-faq-home" id="faq">
  <div class="container">
    <span class="section-label">Perguntas frequentes</span>
    <h2 class="reveal">O que as pessoas perguntam<br>antes de pedir orçamento.</h2>
    <div class="faq-home-list">
${faqHome.map(q => `      <details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('\n')}
    </div>
  </div>
</section>
<style>.s-faq-home{padding:6rem 1.5rem}.faq-home-list{max-width:780px;margin-top:2rem;display:grid;gap:.75rem}.faq-home-list details{background:rgba(10,9,6,.8);border:1px solid rgba(139,47,212,.18);border-radius:12px;padding:1.1rem 1.4rem}.faq-home-list summary{cursor:pointer;font-weight:600;color:#f8f4ee;font-size:.97rem}.faq-home-list p{margin-top:.8rem;color:#cdc4b8;font-size:.92rem;line-height:1.8}</style>

`;
  if (!h.includes('<!-- CTA FINAL -->')) throw new Error('marcador CTA FINAL não achado na home');
  h = h.replace('<!-- CTA FINAL -->', sec + '<!-- CTA FINAL -->');
}
wr('index.html', h);

let s = rd('sobre.html');
if (!s.includes('rel="canonical"')) {
  const m = s.match(/<meta name="description" content="([^"]*)"/), tt = s.match(/<title>([^<]*)<\/title>/);
  s = s.replace(m[0], m[0] + `>\n<link rel="canonical" href="${SITE}/sobre.html">\n<meta property="og:title" content="${tt[1]}">\n<meta property="og:description" content="${m[1]}">\n<meta property="og:image" content="${SITE}/assets/img/IMG_0889.webp">\n<meta property="og:url" content="${SITE}/sobre.html">\n<meta property="og:type" content="website">\n<meta property="og:locale" content="pt_BR">\n<meta name="twitter:card" content="summary_large_image"`);
  wr('sobre.html', s);
}

// ───────────────────────── 5) robots.txt + sitemap.xml ─────────────────────────
const urls = [['/', '1.0'], ['/sobre.html', '0.6'], ['/portfolio.html', '0.7'], ...PAGES.map(p => [`/servicos/${p[0]}.html`, '0.9'])];
wr('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u[0]}</loc><lastmod>${TODAY}</lastmod><priority>${u[1]}</priority></url>`).join('\n')}\n</urlset>\n`);
wr('robots.txt', `User-agent: *\nAllow: /\nDisallow: /meta.html\nDisallow: /lead.php\nDisallow: /leads.json\nDisallow: /default.php\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('sitemap:', urls.length, 'URLs | robots.txt criado');

const miss = new Set();
for (const f of fs.readdirSync(ROOT + 'servicos').map(x => 'servicos/' + x)) {
  for (const m of rd(f).matchAll(/assets\/img\/([^"\s,]+\.(?:webp|png|jpe?g))/g)) { if (!fs.existsSync(ROOT + 'assets/img/' + m[1])) miss.add(f + ' -> ' + m[1]); }
}
console.log('imagens referenciadas que NAO existem:', miss.size ? [...miss] : 'nenhuma');
