# services.dasilva-thiago.dev: contexto e ideia

Documento de passagem para continuar o desenvolvimento desta página. O README cobre deploy e build; aqui ficam o porquê, as decisões e o que falta.

## Objetivo

Página de vendas (PT-BR em `/`, com versões em inglês em `/en` e espanhol em `/es`) para conseguir clientes de freelance, separada do portfólio principal (dasilva-thiago.dev), que fala com recrutadores.

- Meta imediata: faturar ao menos R$ 100/mês (o custo da assinatura do Claude). O ideal é passar disso.
- Público: donos de pequenos negócios e comércio local (fase 2 do plano) e clientes que chegam pelo Workana, 99Freelas e Fiverr. São pessoas leigas, que quase sempre abrem a página **pelo celular** a partir de um link de proposta, WhatsApp ou Instagram.
- Ação que importa: o visitante entrar em contato e pedir orçamento.

## Histórico de decisões

**v1 (descartada).** Página longa e textual: parágrafos por serviço, números do eduAssets em destaque, 4 passos, 5 perguntas no FAQ. O Thiago rejeitou: "MUITO textual, pouco mobile friendly e nada intuitivo", porque o texto cansa o cliente antes de ele decidir contratar.

**v2 (atual).** Refeita a partir de pesquisa sobre landing pages e portfólios de freelancer. O que a pesquisa indicou:
- A maior parte do tráfego vem do celular, e páginas curtas com um único CTA claro convertem melhor.
- No celular, a regra é escrever o texto e cortar pela metade.
- Nos pedidos de landing page do Workana e nas ofertas do Fiverr para o Brasil, o padrão é um CTA de WhatsApp em todas as seções.
- Site de freelancer precisa mostrar logo o que a pessoa faz: serviço, preço e prova.

Regras que valem daqui em diante:
1. **Mobile first.** O CSS base é para celular; `min-width: 700px` vira tablet e `1000px` vira desktop.
2. **Imagem antes de texto.** Cada serviço tem uma ilustração e **uma frase**. Nada de parágrafos.
3. **Contato sempre a um toque.** Botão "Quero" em cada card, barra fixa "Orçamento grátis" no rodapé do celular e um CTA no topo e outro no fim.
4. **Prova concreta e curta.** Uma linha de confiança (eduAssets em uso numa escola estadual) e selos nos projetos, como "1.971+ empréstimos".
5. **Falar do resultado para o cliente, não da tecnologia.** O título é "Menos trabalho manual. Mais tempo para o seu negócio."
6. **Preço "a partir de".** O preço final vem fechado na proposta, antes de começar.

## Estrutura atual da página

1. Topo: chip, título, subtítulo, CTA "Pedir orçamento" + "Ver serviços", linha de confiança e foto real do eduAssets em uso na escola (`eduassets-escola.webp`).
2. "O que muda no seu dia a dia": 3 pares antes → depois com ícones.
3. Serviços: 6 cards com mini-interface em SVG, frase, preço e botão "Quero".

   | Serviço | A partir de | Arte (`src/art/`) |
   |---|---|---|
   | Sistema sob medida | R$ 900 | sistemas.svg |
   | Automação de planilhas | R$ 150 | planilhas.svg |
   | Site ou landing page | R$ 400 | sites.svg |
   | Comércio local (cardápio com QR code, perfil no Google) | R$ 150 | comercio-local.svg |
   | Google Planilhas (Apps Script) | R$ 120 | apps-script.svg |
   | Correção de erros | R$ 80 | bugs.svg |

4. Projetos reais: 4 cards (eduAssets, Aviation Safety/Power BI, Buenos Aires Explorer, ParkSchool ALPR) com link para o portfólio. No celular eles deslizam para o lado; no tablet ficam em 2 colunas e no desktop em 4.
5. Como funciona: 3 passos com ícone.
6. Dúvidas comuns: 3 perguntas (prazo, pagamento, dependência).
7. Fechamento: "Vamos conversar?", CTA e redes sociais.
8. Barra fixa de CTA, só no celular.

Os preços vêm da tabela de referência dos modelos de proposta: `Valor = horas × valor-hora (R$ 40) × 1,3`.

## Arquitetura (resumo)

- Site estático, no mesmo padrão do `cv-site/`: projeto Vercel separado, Root Directory `services-site`, Framework "Other", Output `public`, sem build na Vercel.
- `public/index.html` é **gerado**. Edite `src/index.template.html` e rode `node services-site/tools/build.mjs`. O build injeta a nav e as redes do `cv-site`, os ícones Font Awesome em SVG inline e os botões de contato.
- `public/assets/services.css` é o CSS da página. `site.css`, `site.js`, `theme.js` e as fontes são copiados do `cv-site` (temas claro, escuro e alto contraste).
- Cada card de serviço mostra uma mini-interface em SVG inline (`src/art/<nome>.svg`), desenhada com os tokens da página, então acompanha os temas claro, escuro e alto contraste. Elas substituíram as ilustrações genéricas geradas pelo Pillow (removidas em 2026-12-05). O topo usa uma foto real do eduAssets em uso na escola.
- A CSP é rígida (só recursos do próprio site), então nada de CDN, Google Fonts ou scripts de terceiros sem ajustar o `vercel.json`.
- A página **é indexada**, ao contrário do `cv-site`.

## Pendências

- [ ] **Número de WhatsApp** (de preferência comercial ou WhatsApp Business, porque fica público). Preencha `WHATSAPP` em `tools/build.mjs` e rode o build. Todos os botões passam a abrir o `wa.me` com uma mensagem pronta. Hoje eles abrem e-mail.
- [ ] Aprovar os preços "a partir de" e a regra de pagamento (50% no início e 50% na entrega, por Pix).
- [ ] Testar o tema de alto contraste (claro e escuro já foram conferidos no celular e no desktop).
- [ ] Commit, push e criação do projeto na Vercel com o domínio `services.dasilva-thiago.dev`.
- [ ] Depois do deploy: colocar o link nos perfis do Workana, 99Freelas e Fiverr e nas propostas. Opcionalmente, linkar a partir do portfólio principal.

Ideias para depois, só se não aumentarem o texto:
- Depoimentos de clientes (assim que houver o primeiro trabalho entregue).
- Prints reais de trabalhos para comércio local no lugar das ilustrações genéricas.
- Contagem de cliques nos CTAs (exige ajustar a CSP).

## Testar localmente

```sh
node services-site/tools/build.mjs
node tests/serve-static.mjs services-site/public 4174   # http://localhost:4174/
```

O servidor guarda os arquivos em memória: reinicie-o depois de mudar CSS ou imagens.
