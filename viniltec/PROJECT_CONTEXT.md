# Viniltec — Contexto do Projeto e Planejamento ChatGPT Ads (PDV)

> Atualizado em: 27/11/2026

## Identificadores e Acessos

- **Empresa:** Viniltec (Comunicação Visual) — domínio `graficaviniltec.com` / `viniltec.com.br`
- **Google Ads:** `5108662178` (backup mais recente: `c:\dev\ads-memory\backups\grafica-viniltec\google-2026-11-10.json`)
- **GA4:** Property `538627197` · Measurement ID `G-L4N12S6L69`
- **GTM:** Container `GTM-W36SLQK4` (accounts/6232005486/containers/185720863)
- **LP de PDV:** `https://graficaviniltec.com/pdv/` (em 25/11/2026, `Invoke-WebRequest` do ambiente local deu timeout; editar/testar em rede liberada)
- **OpenAI Ads (ChatGPT Ads):** Pendente conta própria da Viniltec em `ads.openai.com`, geração de `OPENAI_ADS_API_KEY_VINILTEC` no `.env` e verificação do domínio `graficaviniltec.com` no Ads Manager (sem isso a API retorna 403).

## Base Google Ads — PDV & Eventos (27/08/2026 a 25/11/2026)

- `Campanha 3: Sinalização e Eventos` (23767068844): R\$ 1.824,72 · 119,5 conv. · CPA R\$ 15,27
- `[Search] PDV` (21338239126): R\$ 1.740,31 · 106,0 conv. · CPA R\$ 16,42
- `Campanha 1: PDV - Papelão` (23767067974): R\$ 1.817,68 · 70,5 conv. · CPA R\$ 25,78
- `[REESTRUCT] PDV - Master` (23597577827): R\$ 1.718,13 · 33,0 conv. · CPA R\$ 52,06

### Produtos que mais convertem (termos reais)
1. **Totens e Cubos de Papelão:** totem personalizado, totem de papelão tamanho real, totem cubo / cubo personalizado.
2. **Backdrops e Painéis para Eventos:** backdrop bh/em bh, backdrop retrátil, desmontável, pantográfico e de papelão.
3. **Displays e Expositores:** display de mesa, display expositor, expositor de papelão para balcão.
4. **Merchandising de Gôndola:** wobblers, stoppers, móbiles, réguas e testeiras de gôndola, roletas e precificadores.

### Clusters a evitar nos `context_hints` (não há palavra negativa no ChatGPT Ads)
- Pessoa física procurando item avulso de festa/decoração;
- `suporte para banner` / `banner roll up` genérico barato;
- `gráfica rápida` / impressos em papel.

## Plano Proposto — ChatGPT Ads

- **Campanha:** `[ChatGPT] Viniltec — PDV & Eventos` (`BR`, iniciando `paused`)
- **Destino:** `https://graficaviniltec.com/pdv/?utm_source=openai&utm_medium=cpc&utm_campaign=chatgpt_pdv`
- **Grupos de Anúncio (4):**
  1. `G1 — Totens e Cubos de Papelão (PDV)`
  2. `G2 — Backdrops e Painéis para Eventos`
  3. `G3 — Displays e Expositores de Balcão e Chão`
  4. `G4 — Merchandising de Gôndola (Wobbler, Stopper, Régua)`

## Próximos Passos Pendentes

1. Confirmar criação/acesso da conta da Viniltec em `ads.openai.com`, salvar `OPENAI_ADS_API_KEY_VINILTEC` e verificar `graficaviniltec.com`.
2. Definir abrangência (Brasil todo vs filtro MG/BH no texto do anúncio) e modelo de lance inicial (oCPC após instalar pixel `oaiq` no `GTM-W36SLQK4`, ou CPC para validação inicial).
3. Gerar o JSON final com 10–14 `context_hints` por grupo e variações de copy (`title` ≤ 50 chars, `body` ≤ 100 chars, sem prometer garantia/preço/arte inclusa) e subir pausado via `c:\dev\openai-ads.js`.
