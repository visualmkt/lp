const fs = require('fs');
const D = __dirname;
const css = fs.readFileSync(`${D}/../sigma-letra-caixa/template.html`, 'utf8').match(/<style>[\s\S]*?<\/style>/)[0];
const LOGO = 'https://sigmars.com/wp-content/uploads/2026/10/sigma-logo-420.png';
const EVM = JSON.parse(fs.readFileSync(`${D}/media-eventos.json`, "utf8"));
const EV = n => { if (!EVM[n]) throw new Error("foto " + n + " sem upload no WP"); return EVM[n]; };
const PHONE = '555130324009';
const UP = 'https://sigmars.com/wp-content/uploads/2019/08/';
const wa = t => `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent(t)}`;
const icon = n => { const s = fs.readFileSync(`${D}/icons/${n}.svg`, 'utf8'); return `<svg viewBox="${s.match(/viewBox="([^"]+)"/)[1]}" aria-hidden="true">${s.match(/<path[^>]*\/>/g).join('')}</svg>`; };
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const btn = (href, txt, loc, cls = 'btn') => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer" data-action="whatsapp" data-location="${loc}">${icon('whatsapp')}${txt}</a>`;

const GAL_EVENTOS = [
  [1, 'Backdrop curvo da Pista de Patinação em shopping'], [4, 'Backdrop Movimento Power Porto Alegre'], [5, 'Backdrop Abril Azul com tapete vermelho'],
  [6, 'Estrutura com arte do GovTech Summit em palco'], [29, 'Backdrop da Pista de Patinação com apresentador'], [2, 'Sequência de totens iluminados em evento'],
];

const PAGES = {
  'backdrop': {
    title: 'Backdrop para Eventos em Canoas e Porto Alegre',
    desc: 'Backdrop para eventos, feiras e palcos em Canoas e Grande Porto Alegre. Sigma Grandes Impressões, comunicação visual desde 2003. Peça o orçamento pelo WhatsApp.',
    tag: 'Backdrop · Canoas e Grande Porto Alegre',
    h1: 'Backdrop para <span>eventos</span> com a sua marca',
    lead: 'Fundo de palco, área de fotos e credenciamento: a Sigma produz o backdrop do seu evento, com impressão e estrutura, para venda ou locação.',
    msg: 'Olá, vim pelo site e gostaria de um orçamento de backdrop',
    hero: [5, 'Backdrop Abril Azul montado em evento'],
    intro: ['O backdrop é o painel atrás do palco ou da área de fotos, onde ficam a marca do evento e os patrocinadores. É o fundo que aparece em todas as fotos.',
      'Para orçar, a Sigma precisa de três informações: a medida do espaço, se a arte vai em um ou dois lados e a data do evento.'],
    rows: [
      { img: [4, 'Backdrop Movimento Power em evento em Porto Alegre'], h: 'Backdrop Slim autoportante', p: 'Estrutura slim e discreta, de pé sozinha, para fundos de palco e áreas de fotos em ambiente interno.', li: ['Medida padrão 3 x 2 m', 'Arte em 1 ou 2 lados', 'Demais medidas sob encomenda'], b: 'Pedir orçamento de backdrop', loc: 'produto-slim' },
      { img: [1, 'Backdrop curvo da Pista de Patinação em shopping'], h: 'Backdrop personalizado para o seu evento', p: 'Arte e tamanho definidos para o seu espaço: corporativo, feira, congresso, show ou ação em shopping.', li: ['Impressão com a sua arte', 'Medidas conforme o local', 'Venda ou locação da estrutura'], b: 'Pedir orçamento personalizado', loc: 'produto-personalizado' },
    ],
    onde: [['calendar-days', 'Eventos corporativos', 'Fundo de fotos e credenciamento com a marca da empresa.'], ['building', 'Feiras e congressos', 'Painel de estande e área de patrocinadores.'], ['store', 'Shows e shoppings', 'Fundo de palco, áreas VIP e ativações.']],
    steps: [['Chame no WhatsApp', 'Mande a medida do espaço, a data do evento e a arte (ou a ideia da arte).'], ['Receba o orçamento', 'A equipe responde com o valor conforme medida, estrutura e acabamento.'], ['A Sigma produz e entrega', 'O backdrop é impresso e entregue pronto para o seu evento.']],
    faq: [['O que é backdrop?', 'É o painel de fundo usado em palcos, áreas de fotos e credenciamento, com a marca do evento e dos patrocinadores.'], ['Qual a medida do backdrop?', 'A medida padrão do Backdrop Slim é 3 x 2 m. Outras medidas são feitas sob encomenda.'], ['A Sigma faz venda e locação de backdrop?', 'Sim. Informe a data e o local do evento pelo WhatsApp para receber as opções.'], ['Quanto custa um backdrop?', 'O valor muda conforme a medida, a estrutura, o número de lados com arte e o acabamento. Envie as informações pelo WhatsApp para receber o orçamento.']],
    cta: 'Seu evento com a marca em destaque',
  },
  'roll-up': {
    title: 'Banner Roll Up em Canoas e Porto Alegre',
    desc: 'Banner roll up personalizado em Canoas e Grande Porto Alegre. Sigma Grandes Impressões, comunicação visual desde 2003. Peça o orçamento pelo WhatsApp.',
    tag: 'Banner roll up · Canoas e Grande Porto Alegre',
    h1: 'Banner <span>roll up</span> com a sua marca',
    lead: 'O banner que enrola na própria base, monta em segundos e vai na mão para o próximo evento. A Sigma imprime a sua arte e entrega o roll up pronto.',
    msg: 'Olá, vim pelo site e gostaria de um orçamento de banner roll up',
    hero: ['https://sigmars.com/wp-content/uploads/2026/12/roll-up-banner-evento.webp', 'Banner roll up em evento corporativo'],
    intro: ['O roll up é um banner retrátil: a lona fica enrolada dentro da base e sobe presa em uma haste. Desmonta, guarda na bolsa e monta de novo em outro lugar.',
      'Para orçar, a Sigma precisa de três informações: a medida, a quantidade e a arte.'],
    rows: [
      { img: ['https://sigmars.com/wp-content/uploads/2026/12/roll-up-banner-evento.webp', 'Banner roll up em evento corporativo'], h: 'Roll up para eventos e feiras', p: 'Para estandes, recepção de eventos, palestras e ações promocionais.', li: ['Impressão com a sua arte', 'Monta e desmonta sem ferramenta', 'Medida e quantidade sob consulta'], b: 'Pedir orçamento de roll up', loc: 'produto-eventos' },
      { img: ['https://sigmars.com/wp-content/uploads/2026/12/roll-up-banner-empresa.webp', 'Dois banners roll up em recepção de empresa'], h: 'Roll up para lojas e empresas', p: 'Na entrada da loja, na recepção ou no ponto de venda, para divulgar a marca, uma oferta ou uma campanha.', li: ['Troca de arte conforme a campanha', 'Fácil de levar para outro local', 'Peça única ou várias unidades'], b: 'Pedir orçamento para minha empresa', loc: 'produto-lojas' },
    ],
    onde: [['calendar-days', 'Eventos e palestras', 'Na recepção, no palco e na área de credenciamento.'], ['building', 'Feiras e estandes', 'Comunicação vertical que cabe em qualquer estande.'], ['store', 'Lojas e PDV', 'Divulgação de marca, oferta ou campanha.']],
    steps: [['Chame no WhatsApp', 'Mande a medida, a quantidade e a arte (ou a ideia da arte).'], ['Receba o orçamento', 'A equipe responde com o valor conforme medida, quantidade e acabamento.'], ['A Sigma produz e entrega', 'O roll up é impresso e entregue pronto para usar.']],
    faq: [['O que é banner roll up?', 'É um banner retrátil: a impressão fica enrolada na base e sobe presa em uma haste, montando em segundos.'], ['Quais medidas de roll up a Sigma faz?', 'Informe a medida que você precisa pelo WhatsApp e a equipe confirma as opções disponíveis.'], ['Posso pedir mais de um roll up com a mesma arte?', 'Sim. Informe a quantidade no pedido de orçamento.'], ['Quanto custa um banner roll up?', 'O valor muda conforme a medida, a quantidade e o acabamento. Envie as informações pelo WhatsApp para receber o orçamento.']],
    cta: 'Seu roll up pronto para o próximo evento',
    nota: 'Galeria: trabalhos de comunicação visual da Sigma em eventos e shoppings.',
  },
  'backdrop-pantografico': {
    title: 'Backdrop Pantográfico em Canoas e Porto Alegre',
    desc: 'Backdrop pantográfico (painel sanfonado) para eventos e feiras em Canoas e Grande Porto Alegre. Sigma Grandes Impressões desde 2003. Orçamento pelo WhatsApp.',
    tag: 'Backdrop pantográfico · Canoas e Grande Porto Alegre',
    h1: 'Backdrop <span>pantográfico</span> para eventos',
    lead: 'O painel de estrutura sanfonada que abre e fecha como uma tesoura: monta rápido, vira um fundo grande e fecha em pouco espaço para o transporte.',
    msg: 'Olá, vim pelo site e gostaria de um orçamento de backdrop pantográfico',
    hero: ['https://sigmars.com/wp-content/uploads/2026/12/backdrop-pantografico-evento.webp', 'Backdrop pantográfico em evento'],
    intro: ['No backdrop pantográfico, a estrutura articulada se abre em sanfona e recebe a impressão com a sua arte. Fechada, ocupa pouco espaço; aberta, forma o painel de fundo do evento.',
      'Para orçar, a Sigma precisa de três informações: a medida do painel, a arte e a data do evento.'],
    rows: [
      { img: ['https://sigmars.com/wp-content/uploads/2026/12/backdrop-pantografico-evento.webp', 'Backdrop pantográfico como fundo de fotos em evento'], h: 'Painel pantográfico para fundo de fotos', p: 'Para áreas de fotos, credenciamento e fundo de palco em eventos internos.', li: ['Estrutura articulada que abre e fecha', 'Impressão com a sua arte', 'Medida sob consulta'], b: 'Pedir orçamento de pantográfico', loc: 'produto-fotos' },
      { img: ['https://sigmars.com/wp-content/uploads/2026/12/backdrop-pantografico-feira.webp', 'Backdrop pantográfico curvo em estande de feira'], h: 'Pantográfico para feiras e estandes', p: 'Painel de fundo para estandes que precisam montar e desmontar várias vezes.', li: ['Monta rápido no local', 'Fecha compacto para transporte', 'Reaproveite a estrutura em outros eventos'], b: 'Pedir orçamento para feira', loc: 'produto-feiras' },
    ],
    onde: [['calendar-days', 'Eventos corporativos', 'Fundo de fotos e credenciamento.'], ['building', 'Feiras e estandes', 'Painel de fundo do estande.'], ['store', 'Shoppings e ativações', 'Ações promocionais com montagem rápida.']],
    steps: [['Chame no WhatsApp', 'Mande a medida do painel, a data do evento e a arte (ou a ideia da arte).'], ['Receba o orçamento', 'A equipe responde com o valor conforme medida e acabamento.'], ['A Sigma produz e entrega', 'O backdrop é impresso e entregue pronto para montar.']],
    faq: [['O que é backdrop pantográfico?', 'É um painel de fundo com estrutura articulada em sanfona (pantográfica), que abre para formar o painel e fecha para o transporte.'], ['Qual a medida do backdrop pantográfico?', 'Informe a medida que você precisa pelo WhatsApp e a equipe confirma as opções disponíveis.'], ['Pantográfico é o mesmo que painel pop up?', 'Os dois nomes são usados para painéis de estrutura articulada que abrem em sanfona. Descreva o uso pelo WhatsApp e a Sigma indica a melhor opção.'], ['Quanto custa um backdrop pantográfico?', 'O valor muda conforme a medida e o acabamento. Envie as informações pelo WhatsApp para receber o orçamento.']],
    cta: 'Seu painel de fundo, pronto para montar',
    nota: 'Galeria: trabalhos de comunicação visual da Sigma em eventos e shoppings.',
  },
  'solucoes-para-eventos': {
    title: 'Estruturas para Eventos em Canoas e Porto Alegre',
    desc: 'Backdrop, banner roll up, backdrop pantográfico e totens para eventos e feiras em Canoas e Grande Porto Alegre. Sigma Grandes Impressões desde 2003. Venda e locação.',
    tag: 'Eventos e feiras · Canoas e Grande Porto Alegre',
    h1: 'Estruturas para <span>eventos</span> com a sua marca',
    lead: 'Backdrops, roll ups, painéis pantográficos e totens para eventos corporativos, feiras, shows e ações em shopping. Venda e locação.',
    msg: 'Olá, vim pelo site e gostaria de um orçamento para o meu evento',
    hero: [5, 'Backdrop Abril Azul montado em evento'],
    intro: ['A Sigma produz a comunicação visual do seu evento: o fundo de palco e de fotos, a sinalização de credenciamento e os totens de circulação.',
      'Para orçar, informe a data e o local do evento, as peças que você precisa e a arte (ou a ideia da arte).'],
    rows: [
      { img: [4, 'Backdrop Movimento Power em evento em Porto Alegre'], h: 'Backdrop', p: 'Fundo de palco e área de fotos. Backdrop Slim autoportante para uso interno.', li: ['Medida padrão 3 x 2 m', 'Arte em 1 ou 2 lados', 'Demais medidas sob encomenda'], b: 'Orçamento de backdrop', loc: 'hub-backdrop', link: ['/backdrop-para-eventos/', 'Ver backdrop'] },
      { img: ['https://sigmars.com/wp-content/uploads/2026/12/roll-up-banner-evento.webp', 'Banner roll up em evento corporativo'], h: 'Banner roll up', p: 'Banner retrátil que monta em segundos, para recepção, palestras, estandes e lojas.', li: ['Impressão com a sua arte', 'Monta e desmonta sem ferramenta', 'Medida e quantidade sob consulta'], b: 'Orçamento de roll up', loc: 'hub-rollup', link: ['/roll-up/', 'Ver roll up'] },
      { img: ['https://sigmars.com/wp-content/uploads/2026/12/backdrop-pantografico-feira.webp', 'Backdrop pantográfico curvo em estande de feira'], h: 'Backdrop pantográfico', p: 'Painel de estrutura sanfonada: abre rápido no evento e fecha compacto para o transporte.', li: ['Estrutura articulada', 'Impressão com a sua arte', 'Medida sob consulta'], b: 'Orçamento de pantográfico', loc: 'hub-pantografico', link: ['/backdrop-pantografico/', 'Ver pantográfico'] },
      { img: [9, 'Totem Lona ECO em shopping'], h: 'Totem Lona ECO', p: 'Totem em lona ecológica com acabamento fotográfico fosco, para eventos sustentáveis.', li: ['Medida 60 x 160 cm', 'Encaixe fácil para trocar a arte', 'Com rodinhas'], b: 'Orçamento de Totem ECO', loc: 'hub-totem-eco' },
      { img: [10, 'Totem Backlight retroiluminado'], h: 'Totem Backlight', p: 'Totem retroiluminado com impressão em tecido e LED interno, para ambientes escuros ou destaque à noite.', li: ['Medida 60 x 160 cm', 'Arte nos 2 lados', 'Com rodinhas, montagem plug & play'], b: 'Orçamento de Totem Backlight', loc: 'hub-totem-backlight' },
    ],
    onde: [['calendar-days', 'Eventos corporativos', 'Fundo de fotos, credenciamento e sinalização.'], ['building', 'Feiras e congressos', 'Estandes e totens para alto fluxo de pessoas.'], ['store', 'Shows e shoppings', 'Fundo de palco, áreas VIP e ativações sazonais.']],
    steps: [['Chame no WhatsApp', 'Mande a data e o local do evento, as peças e a arte (ou a ideia da arte).'], ['Receba o orçamento', 'A equipe responde com o valor de venda ou de locação.'], ['A Sigma produz e entrega', 'As peças são impressas e entregues prontas para o evento.']],
    faq: [['A Sigma faz venda e locação?', 'Sim. Informe a data e o local do evento pelo WhatsApp para receber as opções de venda e de locação.'], ['Qual a diferença entre backdrop e totem?', 'O backdrop é o painel de fundo, ideal para palco e fotos em grupo em espaços amplos. O totem é vertical e estreito, ideal para corredores e sinalização.'], ['Quando usar o Totem Backlight?', 'Em eventos noturnos ou locais fechados com pouca luz: o LED interno mantém a arte visível o tempo todo.'], ['Quanto custa?', 'O valor muda conforme as peças, as medidas e o acabamento. Envie as informações pelo WhatsApp para receber o orçamento.']],
    cta: 'Seu evento com a marca em destaque',
  },
  'atendimento-fim-de-ano': {
    title: 'Comunicação Visual no Fim de Ano em Canoas',
    h2: 'O que a Sigma produz para você',
    desc: 'Seu fornecedor está fechado? A Sigma está atendendo: adesivo, lona, letra caixa e impressão para feiras, eventos e festas de fim de ano. Canoas/RS. Orçamento pelo WhatsApp.',
    tag: 'Comunicação visual · Atendimento de fim de ano',
    h1: 'Seu fornecedor está <span>fechado?</span> Nós estamos aqui',
    lead: 'Adesivo, lona, letra caixa e impressão para feiras, eventos e festas de fim de ano. A Sigma está aqui para atender vocês.',
    msg: 'Olá, vim pelo site e preciso de um orçamento de comunicação visual neste fim de ano',
    hero: [UP + 'ad33897c5bdd0d4a8b5d56c7098bdd6d.jpg', 'Adesivo de bolas de Natal aplicado em fachada de vidro'],
    intro: ['A Sigma Grandes Impressões é uma empresa de comunicação visual de Canoas/RS, em atividade desde 2003. Produz adesivos, lonas, letras caixa e material impresso para feiras, eventos e festas.',
      'Para orçar, mande quatro informações pelo WhatsApp: a peça, a medida, a sua cidade e a data em que precisa do material.'],
    rows: [
      { id: 'adesivo', img: [UP + 'PHOTO-2019-03-12-04-04-40.jpg', 'Adesivo de tapume em loja de shopping'], h: 'Adesivo', p: 'Impressão de adesivos para vitrines, fachadas, tapumes, paredes e balcões.', li: ['Com ou sem instalação', 'Impressão com a sua arte', 'Pedido mínimo de 3 m²'], b: 'Pedir orçamento de adesivo', loc: 'produto-adesivo' },
      { id: 'lona', img: [UP + '19399415_1571597699519229_1670142121010789101_n.jpg', 'Lona impressa de grande formato em terreno de obra'], h: 'Lona', p: 'Lona impressa para fachadas, painéis, tapumes e divulgação em grande formato.', li: ['Com ou sem instalação', 'Medida conforme o seu espaço', 'Pedido mínimo de 3 m²'], b: 'Pedir orçamento de lona', loc: 'produto-lona' },
      { id: 'letra-caixa', img: ['https://sigmars.com/wp-content/uploads/2026/10/letras-3d-iluminadas-recepcao-loja.webp', 'Letra caixa iluminada em recepção de loja'], h: 'Letra caixa', p: 'Letra caixa em impressão 3D, feita a partir do seu logotipo, para recepções, lojas e escritórios.', li: ['Feita a partir do seu logotipo', 'Letras em relevo', 'Tamanho conforme o local'], b: 'Pedir orçamento de letra caixa', loc: 'produto-letra-caixa' },
      { id: 'eventos', img: [UP + 'PHOTO-2018-10-22-17-21-48.jpg', 'Backdrop do evento Top of Mídia 2018'], h: 'Impressão para feiras e eventos', p: 'Backdrop, banner roll up, totem e painel para estande, palco, credenciamento e área de fotos.', li: ['Backdrop padrão de 3 x 2 m ou sob encomenda', 'Totem de 60 x 160 cm', 'Venda ou locação de estrutura'], b: 'Pedir orçamento para evento', loc: 'produto-eventos' },
      { id: 'fim-de-ano', img: [UP + '52b4b93785911ce49fab0234526b2396.jpg', 'Balcão adesivado de campanha de Natal em shopping'], h: 'Festas de fim de ano', p: 'Painel de fotos, adesivo de pista e de balcão, faixas em lona e sinalização para confraternização e Réveillon.', li: ['Arte com o tema da sua festa', 'Peças para salões, clubes, lojas e empresas', 'Consulte a data de produção pelo WhatsApp'], b: 'Pedir orçamento para festa', loc: 'produto-fim-de-ano' },
    ],
    selo: 'sede da Sigma; informe a sua cidade pelo WhatsApp',
    galH: 'Adesivos, lonas e letras feitos pela Sigma',
    gal: [
      [UP + '957e31a4-d48b-4cef-aa5d-96cb8f82965b.jpg', 'Escada rolante adesivada em shopping'], [UP + '0c19ce749e933bee52902d47cc992627.jpg', 'Pista de dança adesivada para festa'], [UP + '19274921_1571598129519186_5937291255597834390_n.jpg', 'Instalação de lona de grande formato'],
      ['https://sigmars.com/wp-content/uploads/2026/10/letra-caixa-3d-parede-pedra.webp', 'Letra caixa 3D em parede de pedra'], [UP + '1a2ea7098b6d23b9c458fde77517ceb4.jpg', 'Espaço infantil com painéis impressos em shopping'], [4, 'Backdrop Movimento Power Porto Alegre'],
    ],
    ondeH: 'Quem a Sigma atende',
    onde: [['store', 'Lojas e shoppings', 'Vitrine, fachada, tapume e campanha de virada de ano.'], ['calendar-days', 'Feiras, eventos e festas', 'Backdrop, painel, totem e sinalização.'], ['building', 'Empresas e agências', 'Produção para quem ficou sem fornecedor no fim do ano.']],
    steps: [['Chame no WhatsApp', 'Mande a peça, a medida, a cidade e a data em que precisa.'], ['Receba o orçamento', 'A equipe responde com o valor e confirma a data de produção.'], ['A Sigma produz', 'O material é impresso e preparado para retirada, entrega ou instalação, conforme o combinado.']],
    faq: [['A Sigma está atendendo no fim de ano?', 'Sim. Chame pelo WhatsApp (51) 3032-4009 e informe a peça, a medida e a data em que precisa.'], ['Dá tempo de produzir ainda este ano?', 'Depende da peça, da medida e da arte. Mande as informações pelo WhatsApp e a equipe confirma a data antes de fechar o pedido.'], ['A Sigma atende fora de Canoas?', 'Sim. Informe a sua cidade pelo WhatsApp para combinar retirada, entrega ou instalação.'], ['Existe pedido mínimo?', 'Para adesivos e lonas, o pedido mínimo é de 3 m². Para as demais peças, consulte pelo WhatsApp.'], ['Quanto custa?', 'O valor muda conforme a peça, a medida e o acabamento. Envie as informações pelo WhatsApp para receber o orçamento.']],
    cta: 'Seu fornecedor fechou? Fale com a Sigma',
  },
};

function page(slug, c) {
  const W = wa(c.msg);
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const biz = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'Sigma Grandes Impressões', url: 'https://sigmars.com', telephone: '+55-51-3032-4009', email: 'contato@sigmars.com', image: LOGO, foundingDate: '2003', address: { '@type': 'PostalAddress', streetAddress: 'Rua Ana Maria, 1513 - Fátima', addressLocality: 'Canoas', addressRegion: 'RS', addressCountry: 'BR' }, openingHours: 'Mo-Fr 08:00-18:00', areaServed: 'RS' };
  const fig = ([n, alt], w = 1000, h = 800, lazy = true) => `<img src="${typeof n === 'string' ? n : EV(n)}" alt="${esc(alt)}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'}>`;
  return `<!-- wp:html -->
<meta name="description" content="${esc(c.desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,500;0,700;0,800;0,900;1,800;1,900&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(biz)}</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${css.replace('</style>', '.sg .foot svg{display:inline-block;width:1.1em;height:1.1em;vertical-align:-.15em;margin-right:6px}.sg .row[id]{scroll-margin-top:90px}</style>')}
<div class="sg">
<header class="top"><div class="wrap"><a href="#topo" aria-label="Sigma Grandes Impressões"><img src="${LOGO}" alt="Sigma Grandes Impressões" width="420" height="147"></a>${btn(W, 'Orçamento', 'header', 'btn btn-sm')}</div></header>
<section class="hero" id="topo"><div class="hero-bg">${fig(c.hero, 1400, 788, false)}</div><div class="wrap">
<span class="tag">${c.tag}</span><h1>${c.h1}</h1><p>${c.lead}</p>${btn(W, 'Pedir orçamento pelo WhatsApp', 'hero')}<p class="note">Resposta pelo WhatsApp, de segunda a sexta, das 8h às 18h.</p></div></section>
<div class="selos"><div class="wrap"><div class="selo"><b>Desde 2003</b><span>de comunicação visual</span></div><div class="selo"><b>+5 mil</b><span>projetos entregues, de pequenas a grandes empresas do RS</span></div><div class="selo"><b>Canoas</b><span>${c.selo || 'atendimento em Canoas e na Grande Porto Alegre'}</span></div></div></div>
<section class="sec"><div class="wrap"><span class="eyebrow">${c.tag.split(' · ')[0]}</span><h2>${c.h2 || c.title.split(' em ')[0]}</h2>${c.intro.map(t => `<p class="lede">${t}</p>`).join('')}
${c.rows.map((r, i) => `<div${r.id ? ` id="${r.id}"` : ''} class="row${i % 2 ? ' rev' : ''}"${r.img ? '' : ' style="grid-template-columns:1fr;max-width:640px"'}>${r.img ? `<figure>${fig(r.img)}</figure>` : ''}<div><h3>${r.h}</h3><p>${r.p}</p><ul>${r.li.map(l => `<li>${icon('check')}${l}</li>`).join('')}</ul>${btn(W, r.b, r.loc)}${r.link ? ` <a href="${r.link[0]}" style="display:inline-block;margin:14px 0 0 4px;font-weight:700;color:var(--gd)">${r.link[1]} →</a>` : ''}</div></div>`).join('\n')}
</div></section>
<section class="sec sec-alt" id="trabalhos"><div class="wrap"><span class="eyebrow">Trabalhos da Sigma</span><h2>${c.galH || 'Comunicação visual da Sigma em eventos'}</h2><div class="gal">${(c.gal || GAL_EVENTOS).map(g => `<figure>${fig(g, 800, 800)}</figure>`).join('')}</div>${c.nota ? `<p class="lede" style="margin-top:16px;font-size:.85rem">${c.nota}</p>` : ''}</div></section>
<section class="sec"><div class="wrap"><span class="eyebrow">Onde usar</span><h2>${c.ondeH || 'Para cada tipo de evento'}</h2><div class="onde">${c.onde.map(([ic, b, s]) => `<div class="o">${icon(ic)}<div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div></div></section>
<section class="sec sec-alt"><div class="wrap"><span class="eyebrow">Como pedir</span><h2>Do pedido ao material pronto</h2><div class="steps">${c.steps.map(([b, t]) => `<div class="st"><b>${b}</b>${t}</div>`).join('')}</div></div></section>
<section class="sec" id="faq"><div class="wrap"><span class="eyebrow">Dúvidas</span><h2>Perguntas frequentes</h2><div class="faq">${c.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}${icon('chevron-down')}</summary><p>${a}</p></details>`).join('')}<details><summary>Onde fica a Sigma e qual o horário?${icon('chevron-down')}</summary><p>Rua Ana Maria, 1513, Fátima, Canoas - RS. Atendimento de segunda a sexta, das 8h às 18h.</p></details></div></div></section>
<section class="sec cta"><div class="wrap"><h2>${c.cta}</h2><p>Chame a Sigma no WhatsApp e receba o orçamento.</p>${btn(W, 'Chamar a Sigma no Whats', 'cta-final')}</div></section>
<footer class="foot"><div class="wrap"><div class="g"><div><img src="${LOGO}" alt="Sigma Grandes Impressões" width="420" height="147" loading="lazy"><p>Comunicação visual em Canoas/RS desde 2003. Backdrops, roll ups, totens, placas, lonas e adesivos.</p></div><div><b>Endereço</b><a href="https://www.google.com/maps/search/?api=1&amp;query=Rua+Ana+Maria%2C+1513%2C+F%C3%A1tima%2C+Canoas+RS" target="_blank" rel="noopener noreferrer">Rua Ana Maria, 1513 - Fátima<br>Canoas - RS</a><br><span>Segunda a sexta, das 8h às 18h</span></div><div><b>Contato</b>${btn(W, '(51) 3032-4009 (WhatsApp)', 'rodape', '').replace('class=""', '')}<br><a href="mailto:contato@sigmars.com">contato@sigmars.com</a><br><a href="https://www.instagram.com/sigmagrandesimpressoes" target="_blank" rel="noopener noreferrer">@sigmagrandesimpressoes</a></div></div><div class="bot">© Sigma Grandes Impressões. Todos os direitos reservados.</div></div></footer>
</div>
<script>
window.dataLayer=window.dataLayer||[];
document.querySelectorAll('.sg [data-action="whatsapp"]').forEach(function(el){el.addEventListener('click',function(){window.dataLayer.push({event:'whatsapp_click',location:el.dataset.location,pagina:'${slug}'});});});
</script>
<!-- /wp:html -->`;
}
fs.mkdirSync(`${D}/out`, { recursive: true });
for (const [slug, c] of Object.entries(PAGES)) {
  const html = page(slug, c);
  fs.writeFileSync(`${D}/out/${slug}.html`, html);
  console.log(slug, html.length, 'bytes');
}
module.exports = PAGES;
