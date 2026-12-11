// Converte miniaturas baixadas do Instagram (c:/tmp/afig/<id>.jpg) em WebP 480/900 dentro de assets/img.
const sharp = require('c:/dev/node_modules/sharp'), fs = require('fs');
const SRC = 'c:/tmp/afig/', OUT = 'c:/lp/artefinal/assets/img/';
const map = {
  'door-arte-porta-madeira': 'Df1l5Dui6yO', 'door-arte-showroom': 'DgA8rcXBFy5',
  'impressao-3d-retroiluminacao-led': 'DghVQdlh7Ui', 'varanda-giga-instalada': 'DgaaA-jiTtQ', 'varanda-giga-producao': 'DgI33_4hdQi', 'impressora-3d-letra-jato': 'DgLFh7qiRvW', 'letra-3d-impressa-verde': 'Df-MY0RifLz',
  'logo-luminosa-producao': 'Df6toPQCRvU', 'letra-luminosa-j-verde': 'DgCbvndhUDT', 'totem-indoor-logo-luminosa': 'Dgzo7awDvy9', 'totem-alto-padrao-tv': 'Dg0oI19hZ7u',
  'curso-arte-letra-caixa-sala': 'DgTW868OjcM', 'curso-letra-caixa-s-preta': 'DgQSe-SBHm1', 'curso-letra-caixa-pratica': 'DgTVFG5u9ta', 'curso-arte-letra-caixa-turma-rj': 'DgU6U2OiYGA', 'curso-painel-led-ct': 'DfvHeJFBPQB', 'curso-painel-led-pratica': 'DfvC1F9CxDC',
  'acm-3d-revestimento-producao': 'Df0SmyzB30S', 'acm-3d-amostra-textura': 'Df8G27Yuiyj', 'ripado-acm-amadeirado': 'DgewfJwhPkn', 'acm-dobras-precisas': 'Dg0AMrqChSP', 'acm-acabamento-alto-padrao': 'DggB0__hKxC',
};
(async () => {
  let tot = 0;
  for (const [name, id] of Object.entries(map)) {
    const src = SRC + id + '.jpg'; if (!fs.existsSync(src)) { console.log('FALTA', id); continue; }
    for (const w of [480, 900]) {
      const out = `${OUT}${name}-${w}.webp`;
      await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 62, effort: 6, smartSubsample: true }).toFile(out);
      tot += fs.statSync(out).size;
    }
  }
  console.log('imagens novas:', Object.keys(map).length, '× 2 tamanhos | total KB:', Math.round(tot / 1024));
})();
