// Cria (ou atualiza) UMA página WP a partir de out/<slug>.html.
// Uso: node publish.js <slug> "<título>"   (cria se o slug não estiver em page-ids.json; recusa slug que já existe no site)
require('c:/dev/node_modules/dotenv').config({ path: 'c:/dev/.env', quiet: true });
const fs = require('fs');
const D = __dirname;
const [slug, title] = process.argv.slice(2);
const base = new URL(process.env.WP_URL_SIGMARS).origin;
const H = {
  Authorization: 'Basic ' + Buffer.from(`${process.env.WP_USER_SIGMARS}:${process.env.WP_APP_PASSWORD_SIGMARS}`).toString('base64'),
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
  'Content-Type': 'application/json',
};
(async () => {
  if (!slug || !title) throw new Error('uso: node publish.js <slug> "<título>"');
  const F = `${D}/page-ids.json`;
  const ids = JSON.parse(fs.readFileSync(F, 'utf8'));
  if (!ids[slug]) {
    const e = await (await fetch(`${base}/wp-json/wp/v2/pages?slug=${slug}&status=any`, { headers: H })).json();
    if (!Array.isArray(e)) throw new Error('consulta de slug falhou: ' + JSON.stringify(e).slice(0, 200));
    if (e.length) throw new Error(`slug ${slug} já existe no site (id ${e[0].id}) e não está em page-ids.json`);
  }
  const content = fs.readFileSync(`${D}/out/${slug}.html`, 'utf8');
  const r = await fetch(`${base}/wp-json/wp/v2/pages${ids[slug] ? '/' + ids[slug] : ''}`, {
    method: 'POST', headers: H, body: JSON.stringify({ title, slug, status: 'publish', template: 'elementor_canvas', content }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`${r.status} ${JSON.stringify(j).slice(0, 300)}`);
  ids[slug] = j.id;
  fs.writeFileSync(F, JSON.stringify(ids, null, 2));
  console.log('PÁGINA', j.id, j.status, j.template, j.link);
})().catch(e => { console.error('ERRO', e.message); process.exit(1); });
