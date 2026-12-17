# 11 — Histórico de mudanças

[← Voltar ao índice](../DOCUMENTACAO.md)

O que foi feito em cada commit, do mais recente para o mais antigo, com os arquivos mexidos. Serve para tirar dúvidas como "quando isso mudou?" ou "onde está aquilo?".

- **Linhas:** são as linhas do arquivo **depois** da mudança (ex.: `144–171` = da linha 144 à 171). "Arquivo novo" = o arquivo inteiro foi criado; "só remoções" = só foram apagadas linhas.
- **Commits grandes** (criação de site, dezenas de arquivos): aparecem as pastas principais, e não linha por linha.
- **Ver o commit completo:** no GitHub, `https://github.com/caduaquinomorais/adesampa-rebranding-institucional/commit/<código>`. No computador: `git show <código>`.
- **Commits até 17/12/2026** (todos os códigos abaixo da mudança para adesampa.com.br) são do repositório anterior, `https://github.com/caduaquinomorais/adesampa-sites/commit/<código>`: o repositório novo começou sem esse histórico.
- **Mudanças ainda sem commit** aparecem no topo, como "commit pendente", com a mensagem sugerida. O código entra depois do commit.

---

## Commit pendente — Mudança para adesampa.com.br e repositório novo (17/12/2026)

**Mensagem sugerida:** "Repositório adesampa-rebranding-institucional: publicação em adesampa.com.br (homolog → /homolog/, main → raiz)"

O projeto saiu do repositório `adesampa-sites` (publicado em oranilom.com.br/homolog/, na KingHost) para o repositório `adesampa-rebranding-institucional`, publicado em adesampa.com.br. A branch `homolog` publica a homologação em adesampa.com.br/homolog/ e a branch `main` publica a produção na raiz do domínio, com a mesma árvore de pastas. O deploy fica desligado até a variável `FTP_SERVER` ser cadastrada no GitHub. Passo a passo em [docs/PRIMEIRO_DEPLOY.md](../docs/PRIMEIRO_DEPLOY.md).

| Arquivo | O quê |
|---|---|
| `packages/ui/src/data/institucional.ts` | Mapa `SITES`: `teste` = adesampa.com.br/homolog/…, `producao` = adesampa.com.br/…; pasta FTP `.` = raiz |
| `.github/workflows/testes.yml` | Push em `main` e `homolog`; ambiente pela branch; `FTP_SERVER` sem valor padrão; certificado TLS conferido pelo nome e com ou sem cadeia completa; pasta raiz (`.`) |
| `scripts/deploy-plano.mjs` | Comparação com o último run da mesma branch que publicou algum site; deploy desligado sem `FTP_SERVER`; produção só com `DEPLOY_PRODUCAO=true` |
| `tests/unit/links.test.mjs` | Aceita a pasta `.`; homologação sempre dentro de `homolog/`, produção nunca, e as duas com a mesma estrutura |
| `sites/home/src/content/destaques.yaml`, `sites/home/src/content/paginas/inicio.md` | Links para o Vai Tec e o Teia passam a ser relativos à Home (valem nos dois ambientes) |
| `sites/*/public/.htaccess`, `packages/ui/src/config.ts`, `packages/ui/src/integracao.ts`, `tests/lib/servidor.mjs` | Comentários sem a hospedagem antiga |
| `package.json`, `package-lock.json` | Nome `adesampa-rebranding-institucional` |
| `README.md`, `docs/`, `base-de-conhecimento/` | Endereços, branches e pastas novos; `docs/PRIMEIRO_DEPLOY.md` (arquivo novo) |

---

## Commit pendente — Transparência > Participação social no padrão do projeto e descrições das páginas (10/12/2026)

**Mensagem sugerida:** "Transparência: Participação social no padrão do projeto (conteúdo em .md, Hero, grade responsiva) e descrições de cada página"

A página Participação social (esqueleto de `6ac4dd4`) passou para o padrão das 3 camadas: textos e cards no `.md`, coleção própria e o `Hero` padrão, sem etiqueta. A grade de cards ganhou as regras de tablet e de celular, e a regra `.relacionadas .container` (Notícias), apagada por engano, voltou. As páginas de Acesso à informação ganharam uma `descricao` própria: antes, duas tinham o texto do exemplo do Figma e três repetiam o título. Decisão H-21, pendência P-H11.

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/pages/transparencia/participacao-social/index.astro` | arquivo reescrito | Página com `getEntry`, `Hero` e grade de cards |
| `sites/home/src/content/transparencia/participacao-social.md` | arquivo novo | Título, texto do topo e cards |
| `sites/home/src/content.config.ts` | 13, 55–56, 277–288 | Coleção `participacaoSocial`; `transparencia` ignora esse arquivo |
| `sites/home/src/components/Hero.astro` | 11 | Trilha aceita `pendente` |
| `sites/home/src/styles/site.css` | 462–466, 550, 579 | Grade de cards, `.relacionadas .container` e responsividade |
| `sites/home/src/content/transparencia/{institucional,competencias-atribuicoes,organograma,normas-internas,riccap}.md` | 7 | `descricao` de cada página |
| `base-de-conhecimento/01-mapa-home.md` · `docs/CONTEUDO_HOME.md` · `docs/DECISOES_HOME.md` | 31, 123, 134, 144, 148–160, 170 · 23 · 226, 236–241, 253 | Onde mexer, H-21 e P-H11 |

## 8cbe9be — Páginas de Transparência (Acesso à informação) (08/12/2026)

**Mensagem sugerida:** "Transparência: modelo de página de texto em Acesso à informação, com o exemplo do Figma"

Cópia editável do Figma "Exemplo de página de transparência (2)" no site Home, em `/transparencia/acesso-a-informacao/programa-de-integridade/` (provisória, fora do Google). Um modelo serve todas as páginas desse tipo; cada página é um `.md` em `content/transparencia/`, e o nome do arquivo vira o link. Decisão H-20, pendência P-H10. Depois, campo `botoes` (botões padrão do site no fim do texto), usado em `institucional.md`.

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/pages/transparencia/acesso-a-informacao/[slug].astro` | arquivo novo | Modelo da página (topo azul, data, texto) |
| `sites/home/src/content/transparencia/institucional.md` | arquivo novo | Página Institucional (exemplo do Figma renomeado), com 10 botões |
| `sites/home/src/content.config.ts` | 12, 49–71, 275 | Coleção `transparencia` (com o campo `botoes`) |
| `sites/home/src/lib/conteudo.ts` | 34–40 | `formatarDataExtenso` ("05 de maio de 2026") |
| `sites/home/src/components/Breadcrumb.astro` | 2–5, 7, 14–18 | Item da trilha `pendente` (sem clique) |
| `sites/home/src/styles/site.css` | 451–461, 560 | Bloco "Transparência" (`.documento`) e espaço da trilha no celular |
| `base-de-conhecimento/01-mapa-home.md` · `docs/CONTEUDO_HOME.md` · `docs/DECISOES_HOME.md` | 31, 122, 127–146 · 22 · 223–235, 245 | Onde mexer, H-20 e P-H10 |

## ad959dd — Sampa Empreende ligado ao menu, documentado e com teste do Figma (07/12/2026)

**Mensagem sugerida:** "Sampa Empreende: links no menu, rodapé e eixos, documentação e teste do Figma"

O site Sampa Empreende entrou pelo merge `119a1b5` (branch `site-empreende`). Agora o logo e os 7 itens do Sampa Empreende no Menu de projetos, os 7 links da coluna do rodapé e o card do eixo na Início/Sobre apontam para o site e suas seções. Antes, os itens do menu ficavam escondidos por não terem link. Também ganhou documentação e um teste de comparação com o Figma (13 seções, todas a até 2 px).

| Arquivo | Linhas | O quê |
|---|---|---|
| `packages/ui/src/data/institucional.ts` | 242–252, 355–362 | Links do Empreende no menu e no rodapé (âncoras das seções) |
| `sites/home/src/components/Eixos.astro` | 34 | Card "Sampa Empreende" leva ao site |
| `tests/visual/figma-empreende.json` · `tests/visual/reference/empreende/sampa-empreende-1440.png` | arquivos novos | Teste do Figma e imagem de referência |
| `docs/CONTEUDO_EMPREENDE.md` · `docs/DECISOES_EMPREENDE.md` · `base-de-conhecimento/12-mapa-sampa-empreende.md` | arquivos novos | Guias do site novo (E-01 a E-06, pendências P-E1 e P-E2) |
| `README.md` · `DOCUMENTACAO.md` · `docs/DEPLOY.md` · `docs/FIGMA.md` · `docs/DECISOES_HOME.md` · `base-de-conhecimento/04-mapa-compartilhado.md` | tabelas de sites, índice, pastas FTP, frames, H-menu, exemplo | Site novo citado onde os outros são |

## 119a1b5 — Merge da branch site-empreende (07/12/2026)

Site Sampa Empreende (`sites/empreende/`, página única), feito por brunappontes em 8 commits (30/11 a 04/12/2026). Sem conflitos com a `main`. 36 arquivos, quase todos novos; no código compartilhado, só o registro do site em `institucional.ts` (`SITES.empreende`).

## 5aa2b5a e b12019e — Limpeza de código sem uso (04/12/2026)

Os 2 ícones apagados foram no 5aa2b5a; o resto, no b12019e.

Revisão de código sem uso e do que fica visível no navegador (F12). Nada sensível foi encontrado no que vai para o ar. Saiu o que sobrou do painel da unidade do mapa do Teia (estilos e script do seletor), que deixou de aparecer quando o cartão ficou só com o mapa. Saíram também uma regra repetida, um estilo de erro sem uso e dois ícones que nenhuma página usava. Os dados das unidades em `teia.md` continuam.

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/teia/src/styles/site.css` | só remoções (antigas 108, 168–182, 262, 290) e 216 | Estilos do painel/seletor, `.hero--error` e `.map-card__frame` repetido; comentário atualizado |
| `sites/teia/src/scripts/teia.ts` | 49–53 | Script do seletor de unidade removido; comentário atualizado |
| `sites/home/src/assets/icones/chevron-dir.svg`, `chevron-esq.svg` | apagados | Ícones sem uso |

## b12019e — Novo mapa do Teia (04/12/2026)

Troca do mapa do Google (My Maps) na página do Teia e do texto do botão ("Mapa das unidades"). O endereço tinha vindo com `%22` no fim (aspa copiada do código `<iframe>`) e o site não gerava: foi removido.

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/teia/src/content/paginas/teia.md` | 37, 44 | Texto do botão e endereço do mapa |

## acb49d4 — "Também pode interessar" com as 3 últimas notícias (30/11/2026)

Antes, a seção priorizava notícias da mesma categoria. Agora mostra as 3 mais recentes, de qualquer categoria, sem a notícia que está aberta.

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/pages/comunicacao/noticias/[slug].astro` | 19–21 | Regra das 3 mais recentes |
| `docs/DECISOES_HOME.md` · `base-de-conhecimento/05-cards-e-listas.md` | 73 · 86 | Documentação |

## 8a9de16 — Deploy volta a apagar pastas no servidor (30/11/2026)

No mesmo commit: textos das dúvidas do Vai Tec e ajustes na 404 da Home (mudanças do usuário).

Os deploys de b323ba7 e 2ce66d2 falharam no envio para a KingHost (os testes passaram). A ferramenta de envio não conseguia apagar no servidor as pastas que saíram do site (categoria "Editais e chamadas" e notícias de teste), por usar um caminho errado (`/homolog/…` em vez de `/www/homolog/…`). Agora o deploy descobre o caminho completo da pasta e o usa no envio.

| Arquivo | Linhas | O quê |
|---|---|---|
| `.github/workflows/testes.yml` | 244, 273–292, 308–310, 335, 354 | Descobre e confere o caminho completo; usa nas 3 tentativas de envio |
| `docs/DEPLOY.md` | 44 | Problema conhecido: erro 550 ao apagar pastas |

## 2ce66d2 — Destaques só com o Vai Tec; botão da Praça retirado (30/11/2026)

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/content/destaques.yaml` | só remoções | Fica só o card do Vai Tec (edital aberto) |
| `sites/home/src/pages/index.astro` | 2 linhas | Botão da Praça Green escondido até a página existir |

## b323ba7 — Notícias com nomes descritivos e teste do Figma corrigido (30/11/2026)

O teste automático do GitHub falhou depois do commit ec611cc: o teste do Figma abria a notícia `mais-mulheres-terceira-edicao`, que foi apagada. O teste agora usa a notícia `01-cred-sampa-fundo-de-aval`. As notícias ganharam nomes descritivos (o nome do arquivo vira o endereço: `01.noticia.md` virava `/01noticia/`). O número na frente continua definindo a ordem (maior primeiro, quando a data é igual). Guias atualizados, inclusive a regra de que `categoria` usa o código, e não o nome.

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/content/noticias/01-…` a `06-…` | renomeados | `0N.noticia.md` → `0N-resumo-do-titulo.md` |
| `sites/home/src/content/noticias/05-curso-gratuito-gestao-de-negocios.md` | 28 | Link sem `https://` (o teste de links acusava página inexistente) |
| `tests/visual/figma-home.json` | 40 | Teste aponta para a notícia 01 |
| `base-de-conhecimento/05-cards-e-listas.md` | 75–76, 79, 87 | Como nomear, ordem, código da categoria, aviso do teste |
| `docs/CONTEUDO_HOME.md` | 39, 42 | O mesmo, versão técnica |
| `docs/DECISOES_HOME.md` | H-19, tabela de pendências | P-H9 marcada como resolvida |

## ec611cc — Categorias novas e notícias reais (27/11/2026)

Categorias trocadas (Teia, Microcrédito, Produtos financeiros, Cursos, Editais), as 4 notícias de teste substituídas por 6 notícias reais e ordem das notícias com a mesma data: número maior primeiro.

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/content/categorias.yaml` | 1–10 | Categorias novas |
| `sites/home/src/content/noticias/` | 6 novos, 4 apagados | Notícias reais |
| `sites/home/src/lib/conteudo.ts` | 40 | Desempate pelo número, do maior para o menor |

## 9b224a3 — Botão "Em breve" nos eixos (27/11/2026)

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/content/eixos.yaml` | 13, 17, 21 | `botao: 'Em breve'` em Games, Verde e Criativa |

## 8c2ab02 — Links do Vai Tec e do Espaço Motoboy, e-mail das parcerias (27/11/2026)

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/content/destaques.yaml` | botão do Vai Tec | Link para a página Vai Tec (endereço completo) |
| `sites/home/src/content/paginas/parcerias-governamentais.md` | 38, 52 | Link do Espaço Motoboy e e-mail `contato@adesampa.com.br` (resolve P-H9) |

## ddefce9 — Página Parcerias governamentais (27/11/2026)

A página provisória "Em construção" foi trocada pela página definitiva do Figma: banner, faixa azul, os projetos Smart Sampa e Espaço Motoboy (texto + carrossel de 3 fotos) e o card de contato (decisão H-19). Ficam pendentes o e-mail de contato e o link do botão do Espaço Motoboy (P-H9). Também foram corrigidos números de decisão repetidos no `DECISOES_HOME.md` (hover dos eixos virou H-17; filtro das notícias, H-18).

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/pages/parcerias-governamentais/index.astro` | 1–81 (reescrito) | A página, no lugar da provisória |
| `sites/home/src/content/paginas/parcerias-governamentais.md` | arquivo novo | Textos, projetos, fotos, botão e e-mail |
| `sites/home/src/assets/fotos/parcerias/` (6 fotos) | arquivos novos | Fotos do Smart Sampa e do Espaço Motoboy, baixadas do Figma |
| `sites/home/src/content.config.ts` | 5, 225–251 | Regra dos campos da página |
| `sites/home/src/styles/site.css` | 144, 480–499, 522–526, 571–572 | Estilos da página (procure `.parceria-`) e celular/tablet |
| `tests/visual/figma-home.json` | 53–63 | Página incluída na comparação com o Figma |
| `tests/visual/reference/home/parcerias-1440.png` | arquivo novo | Print do Figma usado no teste |
| `sites/home/src/components/Eixos.astro` · `scripts/noticias.ts` | 6 · 11 | Números de decisão corrigidos (H-17, H-18) |
| `docs/DECISOES_HOME.md` · `docs/CONTEUDO_HOME.md` · `docs/FIGMA.md` · `docs/TESTES.md` · `README.md` · `base-de-conhecimento/01-mapa-home.md` | H-11, H-17, H-18, H-19, P-H9 · tabela · frames · Figma · sites · páginas | Documentação |

## 891847d e e8c415c — Mapa do Teia carrega sozinho, só com o mapa (26/11/2026)

O mapa do Google (My Maps) deixou de precisar de clique: ele aparece interativo quando a pessoa rola até perto dele, na Início e na página do Teia. No Teia, o cartão passou a mostrar só o mapa: o painel com a unidade de exemplo do Figma saiu (os dados continuam no `teia.md`). Decisão H-16; pendência de privacidade P-H8.

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/scripts/mapa.ts` | 1–39 (reescrito) | Carrega o mapa ao chegar perto da seção |
| `sites/teia/src/scripts/teia.ts` | 63–95 | O mesmo no Teia, trocando só a prévia |
| `sites/teia/src/pages/index.astro` | 25, 111–124 | Cartão do mapa só com o mapa (sem o painel da unidade) |
| `docs/DECISOES_HOME.md` · `docs/DECISOES_TEIA.md` | H-04, H-16, P-H8 · TE-01 | Documentação |
| `base-de-conhecimento/03-mapa-teia.md` | 41–45 | Documentação para a equipe |

## 891847d — Filtro das notícias sem recarregar a página (26/11/2026)

Na Comunicação e na lista de notícias, o filtro por categoria e a paginação trocam só os cards, sem recarregar a página. Na Comunicação, o endereço vira `?categoria=…`, que pode ser compartilhado, e o Voltar do navegador desfaz o filtro (decisão H-18).

| Arquivo | Linhas | O quê |
|---|---|---|
| `sites/home/src/scripts/noticias.ts` | arquivo novo | Busca a página do filtro em segundo plano e troca os cards |
| `sites/home/src/pages/comunicacao/index.astro` | 29, 35–42, 114 | Marca a seção e o bloco que pode ser trocado; liga o script |
| `sites/home/src/pages/comunicacao/noticias/[...lista].astro` | 57, 60–67, 71 | O mesmo, na lista de notícias |
| `sites/home/src/styles/site.css` | 346–348 | Espaçamento do bloco e leve esmaecimento enquanto carrega |
| `sites/home/src/components/FiltrosNoticias.astro` | 3–4 | Comentário explicando o comportamento |
| `docs/DECISOES_HOME.md` · `base-de-conhecimento/01-mapa-home.md` | H-18 · tabela de componentes | Documentação |

## ee9f821 — Cabeçalho some ao rolar para baixo nas páginas com submenu (25/11/2026)

Nas páginas dos programas que têm submenu (Sampa Tech, Vai Tec e Teia), o cabeçalho e o submenu ficam presos no topo. Rolando para baixo, o cabeçalho desliza para cima e o submenu fica sozinho no topo; rolando para cima, o cabeçalho volta. Vale em todas as telas. A Home não muda, porque não tem submenu.

| Arquivo | Linhas | O quê |
|---|---|---|
| `packages/ui/src/layouts/BaseLayout.astro` | 53–60 | Com submenu, cabeçalho + submenu ficam dentro de um bloco preso ao topo (`topo-fixo`) |
| `packages/ui/src/styles/header-footer.css` | 223–232 | Topo preso, deslizar em 200 ms e folga das âncoras abaixo do topo |
| `packages/ui/src/scripts/menu.ts` | 99–139 | Esconde o cabeçalho ao descer e mostra ao subir; nunca esconde no começo da página nem com um menu aberto |
| `sites/tech/src/styles/site.css` | 40 | Folga das âncoras passou para o arquivo compartilhado |
| `tests/visual/comparar.mjs` | 68–70, 72 | O teste do cabeçalho "solta" o topo preso antes de comparar (preso, a suavização das letras muda alguns pixels) |
| `docs/HEADER_FOOTER.md` | seção "Submenu do programa" | Documentação do comportamento |
| `base-de-conhecimento/11-historico.md` | arquivo novo | Este histórico |
| `DOCUMENTACAO.md` | tabela "Quero…" | Link para este histórico |

---

## 6ce06dc — Correção ao último commit (25/11/2026)

O teste do Vai Tec barrou o deploy porque as listas Temas e Dúvidas mudaram de tamanho com o conteúdo novo. As 4 seções de lista passaram a ter altura livre no teste (decisão T-06).

| Arquivo | Linhas |
|---|---|
| `tests/visual/figma-tech.json` | 20–23 |
| `docs/DECISOES_TECH.md` | 62–67 |

## 374895b — Correção dos arquivos de texto e efeito dos cards de eixos (25/11/2026)

- **Hover dos cards dos 5 eixos** (Início e Sobre): ao passar o mouse, aparece a versão branca com logo, texto e botão "Saiba mais" (decisão H-17).
- **Arquivos de texto:** foram apagados os comentários (linhas com `#`) de vários `.md` e `.yaml`; no Vai Tec, entrou um tema e saiu uma pergunta das Dúvidas.

| Arquivo | Linhas |
|---|---|
| `sites/home/src/components/Eixos.astro` | 2–9, 17–22, 33–44, 53–64 |
| `sites/home/src/content/eixos.yaml` | arquivo novo |
| `sites/home/src/content.config.ts` | 10, 65–70, 225 |
| `sites/home/src/styles/site.css` | 144–171 |
| `sites/home/src/content/paginas/inicio.md` | 18, 43 |
| `sites/home/src/content/paginas/sobre.md` | 26 |
| `sites/tech/src/content/paginas/vaitec.md` | 58, 100–101 |
| `categorias.yaml`, `destaques.yaml`, `publicacoes.yaml`, `comunicacao.md`, `produtos-digitais.md`, `publicacoes.md` (Home), `inicio.md` (Tech), `teia.md` | só remoções (comentários) |
| `docs/DECISOES_HOME.md` · `docs/CONTEUDO_HOME.md` · `base-de-conhecimento/01-mapa-home.md` | 185–195 · 17 · 43 |

## 08bd1e9 — Link sem destino some do cabeçalho, carrossel automático (24/11/2026)

- Itens do cabeçalho sem destino deixam de aparecer.
- O carrossel passa as fotos sozinho.

| Arquivo | Linhas |
|---|---|
| `packages/ui/src/components/Header.astro` | 10–271 (reorganizado) |
| `packages/ui/src/data/institucional.ts` | 201, 244–260 |
| `sites/home/src/scripts/carrossel.ts` | 40, 42, 46 |
| `sites/home/src/pages/index.astro` | 121 |
| `docs/DECISOES_HOME.md` · `docs/HEADER_FOOTER.md` · `base-de-conhecimento/04-mapa-compartilhado.md` | 176–184 · 34–43, 51 · 56–77 |

## 282b087 — Menu Comunicação e galeria automática (24/11/2026)

- **Menu Comunicação:** lista suspensa com Notícias, Publicações, Central de conteúdo, Manual de marcas, Manual de redação e Contato (decisão H-13).
- **Galeria de fotos** da Início passando sozinha.

| Arquivo | Linhas |
|---|---|
| `packages/ui/src/data/institucional.ts` | 152–156, 175–189, 391 |
| `packages/ui/src/components/Header.astro` | 7–8, 81–90 |
| `packages/ui/src/scripts/menu.ts` | 15–96 (os dois menus suspensos usam o mesmo código) |
| `packages/ui/src/styles/header-footer.css` | 153, 155, 199–222, 356–363 |
| `sites/home/src/components/Galeria.astro` | 5–74 |
| `sites/home/src/scripts/carrossel.ts` | 40–57 |
| `sites/home/src/pages/index.astro` | várias (reformatação) |
| `docs/DECISOES_HOME.md` · `docs/HEADER_FOOTER.md` · `base-de-conhecimento/01` e `04` | 154–175 · 9, 39, 59–76 · — |

## df579d4 — Documentação para a equipe e README (24/11/2026)

Criação da `DOCUMENTACAO.md` e da pasta `base-de-conhecimento/` (guias 00 a 10).

| Arquivo | Linhas |
|---|---|
| `DOCUMENTACAO.md` | arquivo novo |
| `base-de-conhecimento/00` a `10` | arquivos novos |
| `tests/rodar.mjs` | 4, 18, 36–41 |
| `docs/TESTES.md` | 13, 16–17 |

## 6a10874 — Documentação técnica (contexto para o Claude) (23/11/2026)

README e guias técnicos em `docs/`.

| Arquivo | Linhas |
|---|---|
| `README.md` | arquivo novo |
| `docs/ARQUITETURA.md`, `FIGMA.md`, `HEADER_FOOTER.md`, `NOVO_SITE.md`, `RECEITAS.md`, `TESTES.md` | arquivos novos |
| `docs/ONDE_MUDAR.md` · `docs/DEPLOY.md` · `docs/PROMPT_ADESAMPA_SITES.md` | 5–6, 134–136 · 34 · 3–4 |

## 6b607d3 — Página Produtos digitais e títulos do Menu de projetos como links (23/11/2026)

- Página nova `/comunicacao/produtos-digitais/`, com os logos e os 9 ícones do Figma (decisão H-12).
- No Menu de projetos, "Teia" e "Produtos digitais" viraram links; Sampa Ensina, Gestão Sampa e Data Sampa levam às seções da página nova.

| Arquivo | Linhas |
|---|---|
| `sites/home/src/pages/comunicacao/produtos-digitais/index.astro` | arquivo novo |
| `sites/home/src/content/paginas/produtos-digitais.md` | arquivo novo |
| `sites/home/src/components/IconeProduto.astro` | arquivo novo |
| `sites/home/src/assets/icones/produtos/*.svg` (9) e `assets/produtos/logo-*.svg` (3) | arquivos novos |
| `sites/home/src/content.config.ts` | 4–5, 197–218 |
| `sites/home/src/styles/site.css` | 433–451, 476–478, 522–525 |
| `packages/ui/src/data/institucional.ts` | 195–196, 243, 251–260, 375–376 |
| `packages/ui/src/components/Header.astro` | 72 |
| `packages/ui/src/styles/header-footer.css` | 192–194, 331 |
| `docs/DECISOES_HOME.md` · `docs/CONTEUDO_HOME.md` · `docs/ONDE_MUDAR.md` | 110, 141–152, 162 · 15 · 21 |

## 9db9521 — Logos do Menu de projetos como links e deploy com 3 tentativas (23/11/2026)

- Os 5 logos do Menu de projetos viraram links (só o Sampa Tech com destino por enquanto), com um leve zoom no hover.
- O deploy tenta enviar até 3 vezes, com pausas, porque a KingHost às vezes recusa a conexão.
- Guia "Onde mudar o quê" criado.

| Arquivo | Linhas |
|---|---|
| `packages/ui/src/data/institucional.ts` | 188–189, 211, 222–223, 227, 235 |
| `packages/ui/src/components/Header.astro` | 60 |
| `packages/ui/src/styles/header-footer.css` | 184–189 |
| `.github/workflows/testes.yml` | 182, 295–323, 379–383 |
| `docs/ONDE_MUDAR.md` | arquivo novo |
| `docs/DEPLOY.md` · `docs/DECISOES_HOME.md` | 18–19, 42 · 108–109 |

## fa9dbf2 — Teia no projeto e testes visuais em paralelo (23/11/2026)

- Site novo `sites/teia/`, publicado em `/homolog/teia/`, com o mapa interativo carregado só no clique. O Teia antigo (`www/teia/`) continua no ar sem mudanças.
- Os testes visuais passaram a rodar um site por vez, em paralelo.

Principais pastas: `sites/teia/` (site inteiro), `tests/visual/` (referência e `figma-teia.json`), `.github/workflows/testes.yml`, `packages/ui/src/data/institucional.ts` (site no mapa `SITES` e links do menu e do rodapé), `sites/home/src/content/paginas/inicio.md` (links "Saiba mais" do Teia) e `docs/` (`DECISOES_TEIA.md`, `CONTEUDO_TEIA.md`).

## 3db12e8 — Site Sampa Tech e correção do "Atendimento" no rodapé (23/11/2026)

- Site novo `sites/tech/`, publicado em `/homolog/sampa-tech/`, com as páginas Sampa Tech e Aceleração Vai Tec.
- O rodapé dizia "Atendimenro"; corrigido em todos os sites.

Principais pastas: `sites/tech/` (site inteiro), `tests/visual/` (referências e `figma-tech.json`), `referencia/header-footer/` (correção do rodapé), `packages/ui/src/data/institucional.ts` e `docs/` (`DECISOES_TECH.md`, `CONTEUDO_TECH.md`, `DEPLOY.md`).

## 91309ae — Parcerias governamentais e item "Governamental" no cabeçalho (19/11/2026)

- Seção "Parcerias governamentais" na Início, com carrossel de fotos (decisão H-11).
- Item "Governamental" no cabeçalho, levando a uma página provisória ("Em construção").

| Arquivo | Linhas |
|---|---|
| `sites/home/src/pages/index.astro` | 55–70 |
| `sites/home/src/pages/parcerias-governamentais/index.astro` | arquivo novo |
| `sites/home/src/content/paginas/inicio.md` | 20–33 |
| `sites/home/src/content.config.ts` | 88–95 |
| `sites/home/src/components/Galeria.astro` | 6, 12, 25–28 |
| `sites/home/src/styles/site.css` | 271–292, 454 |
| `packages/ui/src/data/institucional.ts` | 125, 151–152 |
| `referencia/header-footer/config.php` · `exemplo.html` · `html/header.html` | 29 · 46–49 · 33–36 |
| `tests/visual/figma-home.json` · `tests/visual/paginas.mjs` | 2, 10–15 · 48–51 |
| `docs/DECISOES_HOME.md` · `docs/CONTEUDO_HOME.md` | 123–137, 147 · 11, 19 |

## 0223cd0 — Menu de projetos, deploy pelo último sucesso e transições do Figma (19/11/2026)

- "Programas" passa a abrir o Menu de projetos, com os logos dos 5 programas (decisão H-09).
- O deploy compara com o último deploy que deu certo, para não perder mudanças de um deploy que falhou.

| Arquivo | Linhas |
|---|---|
| `packages/ui/src/components/Header.astro` | 7–18, 26–33, 48–81 |
| `packages/ui/src/data/institucional.ts` | 147–148, 156–220, 331–332 |
| `packages/ui/src/scripts/menu.ts` | 14–66 |
| `packages/ui/src/styles/header-footer.css` | 147–189, 232, 306–322 |
| `packages/ui/assets/icons/menu-*.svg` (5) | arquivos novos |
| `scripts/deploy-plano.mjs` | 8–9, 12, 22 |
| `.github/workflows/testes.yml` | 103–105, 118–131 |
| `sites/home/src/styles/site.css` | 230, 232 |
| `tests/build/identidade.mjs` · `tests/visual/comparar.mjs` | 24–25 · 78–87 |
| `docs/DECISOES_HOME.md` · `docs/DEPLOY.md` | 94–122 · 1–31 |

## 48c0ad8 — Abertura do Chrome mais resistente nos testes (17/11/2026)

| Arquivo | Linhas |
|---|---|
| `tests/lib/chrome.mjs` | 63–113 |

## ea1ac80 — Links das redes sociais e hovers (17/11/2026)

Links do Instagram, LinkedIn, YouTube e Facebook no rodapé; hover dos botões das redes e dos cards "Nosso impacto" e "Produtos digitais" (decisão H-10).

| Arquivo | Linhas |
|---|---|
| `packages/ui/src/data/institucional.ts` | 190–193 |
| `packages/ui/src/styles/header-footer.css` | 189–193 |
| `sites/home/src/styles/site.css` | 229–239 |
| `referencia/header-footer/` (`config.php`, `exemplo.html`, `html/footer.html`, `assets/css/header-footer.css`) | links e hover iguais aos do site |

## ce366b4 — Links das publicações e primeira versão do mapa do Teia na Início (17/11/2026)

| Arquivo | Linhas |
|---|---|
| `sites/home/src/content/publicacoes.yaml` | 3–67 (campo `arquivo` de cada publicação) |
| `sites/home/src/pages/index.astro` | 86–97 |
| `sites/home/src/scripts/mapa.ts` | arquivo novo |
| `sites/home/src/content.config.ts` | 72, 100–112 |
| `sites/home/src/content/paginas/inicio.md` | 37–40 |
| `sites/home/src/pages/comunicacao/publicacoes/index.astro` | 39 |
| `sites/home/src/styles/site.css` | 213–217 |
| `sites/home/public/.htaccess` | 32 (libera o Google My Maps) |
| `docs/DECISOES_HOME.md` | 48–53 |

## 9f83224 — Notícias de exemplo (17/11/2026)

Três notícias novas, para testar o caminho de publicação.

| Arquivo | Linhas |
|---|---|
| `sites/home/src/content/noticias/feira-empreendedora-fim-de-ano.md`, `microcredito-orientacao-gratuita.md`, `teia-novas-turmas-coworking.md` | arquivos novos |

## 0d39528 — Testes visuais estáveis no Linux (17/11/2026)

| Arquivo | Linhas |
|---|---|
| `tests/lib/chrome.mjs` | 87–89 |
| `tests/visual/comparar.mjs` | 184–196, 270 |

## a9b2328 — Deploy automático na KingHost (17/11/2026)

| Arquivo | Linhas |
|---|---|
| `.github/workflows/testes.yml` | 1–23, 44–47, 86–307 (jobs de deploy) |
| `scripts/deploy-plano.mjs` | arquivo novo |
| `tests/rodar.mjs` | 37–45 |

## a2a5850 — Testes de identidade, links e CI (17/11/2026)

| Arquivo | Linhas |
|---|---|
| `.github/workflows/testes.yml` | arquivo novo |
| `tests/build/identidade.mjs`, `tests/build/links.mjs`, `tests/build/lib.mjs`, `tests/unit/links.test.mjs` | arquivos novos |
| `tests/rodar.mjs` | 3–42 |
| `sites/exemplo/src/pages/index.astro` | 29–30 |

## 1dd6f0d — Site Home a partir do Figma (17/11/2026)

Primeira versão das páginas Início, Sobre, Comunicação, Notícias e Publicações.

Principais pastas: `sites/home/` (site inteiro: páginas, componentes, conteúdo, imagens e estilos) e `tests/visual/` (referências do Figma).

## ba93855 — Correções da revisão (16/11/2026)

| Arquivo | Linhas |
|---|---|
| `packages/ui/src/data/institucional.ts` | 43–52, 71, 141, 153, 183, 257 |
| `packages/ui/src/integracao.ts` | 15–20 |
| `sites/exemplo/public/.htaccess` | 46 |
| `tests/rodar.mjs` | 1–23 |
| `tests/visual/comparar.mjs` | 60–64, 191–217 |

## 1102587 — Criação do projeto: cabeçalho e rodapé compartilhados (16/11/2026)

Estrutura do repositório, pacote compartilhado (cabeçalho, rodapé, layout, cores e fonte), site de exemplo e cópia da referência do Teia.

Principais pastas: `packages/ui/` (componentes, estilos, ícones e fonte), `referencia/header-footer/`, `sites/exemplo/` e `tests/lib/`.
