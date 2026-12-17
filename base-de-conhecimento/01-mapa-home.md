# 01 — Mapa da Home (ADE SAMPA)

[← Voltar ao índice](../DOCUMENTACAO.md)

**Pasta do site:** [sites/home/](../sites/home/) · **Endereço de teste:** adesampa.com.br/intranet/homolog/ · **Produção:** adesampa.com.br/

Este mapa mostra, para **cada seção de cada página**, onde fica:
- 📝 **Conteúdo**: o que aparece (textos, links, fotos, cards);
- 🧱 **Estrutura**: como a seção é montada (ordem, colunas, quais peças usa);
- 🎨 **Visual**: cores, tamanhos e espaços. É o termo que você procura (Ctrl+F) no [site.css](../sites/home/src/styles/site.css).

> O **cabeçalho, o menu e o rodapé** não estão aqui: eles são iguais em todos os sites. Veja [04 — Partes compartilhadas](04-mapa-compartilhado.md).

---

## Arquivos de conteúdo da Home

Todos ficam em [sites/home/src/content/](../sites/home/src/content/):

| Arquivo | O que guarda |
|---|---|
| [paginas/inicio.md](../sites/home/src/content/paginas/inicio.md) | Textos da página inicial |
| [paginas/sobre.md](../sites/home/src/content/paginas/sobre.md) | Textos da página Sobre |
| [paginas/comunicacao.md](../sites/home/src/content/paginas/comunicacao.md) | Textos da página Comunicação e das páginas de notícias |
| [paginas/publicacoes.md](../sites/home/src/content/paginas/publicacoes.md) | Textos da página Publicações |
| [paginas/produtos-digitais.md](../sites/home/src/content/paginas/produtos-digitais.md) | Textos da página Produtos digitais |
| [destaques.yaml](../sites/home/src/content/destaques.yaml) | Cards de "Destaques e oportunidades" |
| [publicacoes.yaml](../sites/home/src/content/publicacoes.yaml) | Revistas e cartilhas |
| [categorias.yaml](../sites/home/src/content/categorias.yaml) | Categorias das notícias (os filtros) |
| [noticias/](../sites/home/src/content/noticias/) | As notícias: **um arquivo por notícia** |
| [transparencia/](../sites/home/src/content/transparencia/) | Páginas de texto de Transparência > Acesso à informação: **um arquivo por página**. Exceções: `transparencia.md` (página Transparência), `participacao-social.md` (página Participação social) e `acesso-a-informacao.md` (página-índice Acesso à informação) |

Fotos, ícones e logos ficam em [sites/home/src/assets/](../sites/home/src/assets/): `fotos/`, `icones/`, `eixos/`, `produtos/` e `publicacoes/`.

---

## Página inicial

**Endereço:** /intranet/homolog/ · **🧱 Estrutura:** [pages/index.astro](../sites/home/src/pages/index.astro) · **📝 Conteúdo:** [paginas/inicio.md](../sites/home/src/content/paginas/inicio.md)

| Seção (de cima para baixo) | 📝 Conteúdo | 🧱 Estrutura | 🎨 Visual (procure no `site.css`) |
|---|---|---|---|
| **Banner** (frase principal e botão) | `inicio.md` → `banner`. Foto de fundo: `assets/fotos/banner-fundo.jpg` | `index.astro`, `<section class="banner">` | `.banner` |
| **Nossos eixos de atuação** (5 programas) | Título e texto: `inicio.md` → `eixos`. Texto de cada card (o que aparece ao passar o mouse): [eixos.yaml](../sites/home/src/content/eixos.yaml). As 5 imagens, os logos e os links ficam **no componente**; as cores dos botões, em `site.css` (procure `.eixo-card`) | [components/Eixos.astro](../sites/home/src/components/Eixos.astro). Imagens em `assets/eixos/` | `Eixos de atuação` |
| **Destaques e oportunidades** (carrossel de cards) | Título: `inicio.md` → `destaques`. **Cards:** [destaques.yaml](../sites/home/src/content/destaques.yaml) | `index.astro` + [components/Carrossel.astro](../sites/home/src/components/Carrossel.astro) | `Carrossel` e `Destaques` |
| **Parcerias governamentais** (texto + fotos) | `inicio.md` → `parcerias` (fotos em `parcerias.itens`) | `index.astro` + [components/Galeria.astro](../sites/home/src/components/Galeria.astro) | `Parcerias governamentais` |
| **Nosso impacto em números** | `inicio.md` → `numeros` | `index.astro`, `<section class="… numeros">` | `Números` |
| **Teia** (texto, botões e mapa) | `inicio.md` → `teia` | `index.astro`, `<section class="… teia">` | `Duas colunas` e `.teia` |
| **Nossos produtos digitais** (3 cards) | `inicio.md` → `produtos`. Ícones em `assets/produtos/` | `index.astro`, `<section class="… produtos">` | `Produtos digitais` |
| **Praça Victor Civita** (texto + fotos) | `inicio.md` → `praca` | `index.astro` + `Galeria.astro` | `Praça Victor Civita` |

---

## Sobre

**Endereço:** /intranet/homolog/sobre/ · **🧱 Estrutura:** [pages/sobre/index.astro](../sites/home/src/pages/sobre/index.astro) · **📝 Conteúdo:** [paginas/sobre.md](../sites/home/src/content/paginas/sobre.md)

| Seção | 📝 Conteúdo | 🧱 Estrutura | 🎨 Visual |
|---|---|---|---|
| **Topo** (título com formas decorativas) | `sobre.md` → `hero` | [components/Hero.astro](../sites/home/src/components/Hero.astro) | `Hero das páginas internas` |
| **Quem somos** | `sobre.md` → `quemSomos` (parágrafos separados por linha em branco) | `sobre/index.astro` | `.bloco-texto` |
| **Como operamos** | `sobre.md` → `comoOperamos` | `sobre/index.astro` | `.bloco-texto` e `.secao--royal` |
| **Eixos de atuação** | `sobre.md` → `eixos` | `Eixos.astro` (o mesmo da página inicial) | `Eixos de atuação` |
| **Pilares** | `sobre.md` → `pilares`. Ícones em `assets/icones/pilar-*.svg` | `sobre/index.astro` | `.pilares` e `.pilar` |

---

## Comunicação

**Endereço:** /intranet/homolog/comunicacao/ · **🧱 Estrutura:** [pages/comunicacao/index.astro](../sites/home/src/pages/comunicacao/index.astro) · **📝 Conteúdo:** [paginas/comunicacao.md](../sites/home/src/content/paginas/comunicacao.md)

| Seção | 📝 Conteúdo | 🧱 Estrutura | 🎨 Visual |
|---|---|---|---|
| **Topo** | `comunicacao.md` → `hero` | `Hero.astro` | `Hero das páginas internas` |
| **Notícias** (as 6 mais recentes, filtros e busca) | Textos: `comunicacao.md` → `noticias`. **Notícias:** pasta [noticias/](../sites/home/src/content/noticias/). Filtros: [categorias.yaml](../sites/home/src/content/categorias.yaml) | `comunicacao/index.astro` + [CardNoticia.astro](../sites/home/src/components/CardNoticia.astro), [FiltrosNoticias.astro](../sites/home/src/components/FiltrosNoticias.astro) e [Paginacao.astro](../sites/home/src/components/Paginacao.astro) | `.noticias-secao`, `.grade-noticias`, `.card-noticia` |
| **Publicações** (chamada com capas) | `comunicacao.md` → `publicacoes` | `comunicacao/index.astro` + `Galeria.astro` | `.publicacoes-chamada` |
| **Manual de marca** | `comunicacao.md` → `manualMarca` (lista `cards`) | `comunicacao/index.astro` | `.manual` |
| **Manual de redação** | `comunicacao.md` → `manualRedacao` | `comunicacao/index.astro` | `.manual` e `.redacao` |
| **Contato** (e-mails) | `comunicacao.md` → `contato` (lista `emails`) | `comunicacao/index.astro` | `.contato` |

### Páginas de notícias

| Página | Endereço | 🧱 Estrutura | 📝 Conteúdo |
|---|---|---|---|
| Lista de todas as notícias (e por categoria) | /comunicacao/noticias/ | [pages/comunicacao/noticias/[...lista].astro](../sites/home/src/pages/comunicacao/noticias/[...lista].astro) | Notícias em `noticias/`; textos em `comunicacao.md` → `paginaNoticias` |
| Uma notícia | /comunicacao/noticias/nome-do-arquivo/ | [pages/comunicacao/noticias/[slug].astro](../sites/home/src/pages/comunicacao/noticias/[slug].astro) | O próprio arquivo da notícia |
| Busca | /comunicacao/noticias/busca/ | [pages/comunicacao/noticias/busca.astro](../sites/home/src/pages/comunicacao/noticias/busca.astro) + [scripts/busca.ts](../sites/home/src/scripts/busca.ts) | Gerada a partir das notícias |

- **Quantas notícias por página:** `NOTICIAS_POR_PAGINA = 6`, em [lib/conteudo.ts](../sites/home/src/lib/conteudo.ts) (🟡).
- **Visual da notícia aberta:** procure `Notícia` no `site.css`.

---

## Publicações

**Endereço:** /intranet/homolog/comunicacao/publicacoes/ · **🧱 Estrutura:** [pages/comunicacao/publicacoes/index.astro](../sites/home/src/pages/comunicacao/publicacoes/index.astro)

| Seção | 📝 Conteúdo | 🧱 Estrutura | 🎨 Visual |
|---|---|---|---|
| **Topo** | [paginas/publicacoes.md](../sites/home/src/content/paginas/publicacoes.md) → `hero` | `Hero.astro` | `Hero das páginas internas` |
| **Revistas** (carrossel) | Título: `publicacoes.md` → `revistas`. **Cards:** [publicacoes.yaml](../sites/home/src/content/publicacoes.yaml) com `tipo: revista`. Capas em `assets/publicacoes/` | `publicacoes/index.astro` + `Carrossel.astro` | `Publicações` e `.card-publicacao` |
| **Cartilhas** (carrossel) | Título: `publicacoes.md` → `cartilhas`. **Cards:** `publicacoes.yaml` com `tipo: cartilha` | o mesmo | o mesmo |

---

## Produtos digitais

**Endereço:** /intranet/homolog/comunicacao/produtos-digitais/ · **🧱 Estrutura:** [pages/comunicacao/produtos-digitais/index.astro](../sites/home/src/pages/comunicacao/produtos-digitais/index.astro) · **📝 Conteúdo:** [paginas/produtos-digitais.md](../sites/home/src/content/paginas/produtos-digitais.md)

| Seção | 📝 Conteúdo | 🧱 Estrutura | 🎨 Visual |
|---|---|---|---|
| **Topo** | `produtos-digitais.md` → `hero` | `Hero.astro` | `Hero das páginas internas` |
| **Uma seção por plataforma** (Sampa Ensina, Gestão Sampa, Data Sampa), com fundo alternado | `produtos-digitais.md` → `produtos` (cada plataforma tem a sua lista `recursos`) | `produtos-digitais/index.astro`. Logos em `assets/produtos/logo-*.svg`. Ícones dos recursos: [IconeProduto.astro](../sites/home/src/components/IconeProduto.astro) | `Página Produtos digitais` e `.produto` |

---

## Outras páginas

| Página | 🧱 Estrutura | Observação |
|---|---|---|
| **Parcerias governamentais** (banner, faixa azul, projetos Smart Sampa e Espaço Motoboy, card de contato) | [pages/parcerias-governamentais/index.astro](../sites/home/src/pages/parcerias-governamentais/index.astro) | Textos, fotos, botão e e-mail: [parcerias-governamentais.md](../sites/home/src/content/paginas/parcerias-governamentais.md). Projeto novo = mais um item em `projetos` (o lado da foto e o fundo alternam sozinhos). Fotos em `assets/fotos/parcerias/`. Visual: `site.css`, procure `.parceria-` |
| **Páginas de Transparência > Acesso à informação** (topo azul com trilha e título, data, texto longo) | [pages/transparencia/acesso-a-informacao/[slug].astro](../sites/home/src/pages/transparencia/acesso-a-informacao/[slug].astro) (um modelo para todas) | Ver a seção abaixo. Visual: `site.css`, procure `.documento` (e `.artigo`, que vem da Notícia) |
| **Transparência** (topo marinho com título e texto; grade de cards com botão) | [pages/transparencia/index.astro](../sites/home/src/pages/transparencia/index.astro) | Figma 689:58711. Mesmo modelo da Participação social. Textos e cards: [transparencia.md](../sites/home/src/content/transparencia/transparencia.md) |
| **Transparência > Acesso à informação** (página-índice: topo azul com trilha, título e texto; grade de cards com botão) | [pages/transparencia/acesso-a-informacao/index.astro](../sites/home/src/pages/transparencia/acesso-a-informacao/index.astro) | Mesmo modelo da Participação social. Textos e cards: [acesso-a-informacao.md](../sites/home/src/content/transparencia/acesso-a-informacao.md) (`link: ''` = botão sem clique) |
| **Transparência > Participação social** (topo azul com trilha, título e texto; grade de cards com botão) | [pages/transparencia/participacao-social/index.astro](../sites/home/src/pages/transparencia/participacao-social/index.astro) | Ver a seção abaixo |
| **Página de erro 404** | [pages/404.astro](../sites/home/src/pages/404.astro) | Visual: `404` |

---

### Páginas de Transparência (Acesso à informação)

Figma: "Exemplo de página de transparência (2)". Exemplo no ar: `adesampa.com.br/intranet/homolog/transparencia/acesso-a-informacao/institucional/`.

| Quero mudar… | Onde | Risco |
|---|---|---|
| 📝 **O texto, o título, a data e a hora** | o `.md` da página em [content/transparencia/](../sites/home/src/content/transparencia/) | 🟢 |
| 🔗 **O link da página** | o **nome do arquivo** `.md` (ex.: `organograma.md` → `.../organograma/`) | 🟢 |
| 🔗 **A parte `/transparencia/acesso-a-informacao/` do link** | o nome das pastas em [pages/transparencia/acesso-a-informacao/](../sites/home/src/pages/transparencia/acesso-a-informacao/) | 🟡 |
| ➕ **Criar outra página igual** | copiar o `.md` com outro nome e trocar os textos | 🟢 |
| 🧱 **A trilha do topo** (Início / Transparência / Acesso à informação) | o `[slug].astro`, lista `trilha` | 🟡 |
| 🎨 **Cores, tamanhos, espaçamentos** | [site.css](../sites/home/src/styles/site.css), bloco "Transparência" (`.documento`) | 🟡 |
| 🔘 **Botões no fim do texto** (texto e link de cada um) | a lista `botoes:` no topo do `.md` (`link: ''` = botão sem clique) | 🟢 |
| 🔘 **Visual dos botões** | botão padrão do site ([Botao.astro](../sites/home/src/components/Botao.astro)); espaço entre eles: `.documento__botoes` no `site.css` | 🟡 |
| 🙈 **Tirar do Google / pôr no Google** | `provisoria: true` ou `false` no `.md` | 🟢 |

**Não use os nomes `transparencia.md`, `participacao-social.md` nem `acesso-a-informacao.md`** para uma página deste tipo: são das páginas Transparência, Participação social e Acesso à informação (com cards).

**Como escrever o texto no `.md`:** linha em branco separa parágrafos. `## Título` = título azul grande. `### Título` = subtítulo em negrito, colado ao parágrafo de baixo. `1.`, `2.`… = lista com i., ii., iii. `- ` = lista com •. `[texto](https://…)` = link (azul, negrito e sublinhado). `[e-mail](mailto:nome@dominio)` = link de e-mail.

### Transparência > Participação social

**Endereço:** /intranet/homolog/transparencia/participacao-social/ · **🧱 Estrutura:** [pages/transparencia/participacao-social/index.astro](../sites/home/src/pages/transparencia/participacao-social/index.astro) · **📝 Conteúdo:** [transparencia/participacao-social.md](../sites/home/src/content/transparencia/participacao-social.md)

O arquivo fica na pasta `transparencia/`, mas **não** segue o modelo de Acesso à informação: tem coleção própria (`participacaoSocial` no `content.config.ts`), e a coleção `transparencia` o ignora.

| Quero mudar… | Onde | Risco |
|---|---|---|
| 📝 **Título e texto do topo** | `participacao-social.md` → `hero` | 🟢 |
| ➕ **Os cards** (título, texto, botão e link) | `participacao-social.md` → `cards` (um item por card; `link: ''` = botão sem clique) | 🟢 |
| 🧱 **A trilha do topo** (Início / Transparência) | `index.astro`, lista `trilha` ("Transparência" é link para /transparencia/) | 🟡 |
| 🎨 **Grade e visual dos cards** (3 colunas no computador, 2 no tablet, 1 no celular) | [site.css](../sites/home/src/styles/site.css), bloco "Grade de cards (Participação social)" (`.grade-cards`, `.card-link`) e a parte de Responsividade | 🟡 |

---

## Peças reaproveitadas (componentes)

Ficam em [sites/home/src/components/](../sites/home/src/components/). Mudar um componente muda **todas as páginas que o usam** (🟡).

| Componente | O que é | Onde aparece |
|---|---|---|
| `Botao.astro` | Botão (azul, contorno, branco, cores dos programas) | Em quase todas as páginas |
| `Hero.astro` | Topo das páginas internas (trilha "Início > …", título e texto) | Sobre, Comunicação, Publicações, Produtos digitais, Participação social, notícias |
| `Breadcrumb.astro` | A trilha "Início > Comunicação > …" | Dentro do Hero |
| `Carrossel.astro` | Fileira de cards com setas | Destaques (Início), Revistas e Cartilhas |
| `Galeria.astro` | Fotos com pontinhos para trocar. Com `automatico={segundos}`, passam sozinhas | Parcerias (automática, 10 s) e Praça (Início), capas (Comunicação) |
| `Eixos.astro` | Os 5 cards dos programas | Início e Sobre |
| `CardNoticia.astro` | O card de uma notícia | Comunicação, lista de notícias, "Também pode interessar" |
| `FiltrosNoticias.astro` | Os botões de categoria e a busca. O filtro e a paginação trocam só os cards, sem recarregar a página ([scripts/noticias.ts](../sites/home/src/scripts/noticias.ts)) | Páginas de notícias |
| `Paginacao.astro` | "1 2 3 próxima" | Páginas de notícias |
| `IconeProduto.astro` | Traduz o nome do ícone (`mapa`, `gratuito`…) para o arquivo | Produtos digitais |

Comportamentos (o que "se mexe") ficam em [sites/home/src/scripts/](../sites/home/src/scripts/): `carrossel.ts` (setas, pontinhos e troca automática), `busca.ts` (busca de notícias) e `mapa.ts` (mapa interativo do Teia na página inicial).

### Troca automática das fotos (ex.: Parcerias a cada 10 s) — 🟡 um site

| Quero… | Onde |
|---|---|
| Mudar o tempo (ex.: de 10 para 6 s) | [index.astro](../sites/home/src/pages/index.astro), na `<Galeria>` de Parcerias: `automatico={10}` |
| Ligar em outra galeria (ex.: Praça) | Acrescente `automatico={10}` na `<Galeria>` dela, na página |
| Desligar | Apague o `automatico={…}` da `<Galeria>` |
| Mudar **como** a troca funciona (pausar, ordem, velocidade da animação) | [carrossel.ts](../sites/home/src/scripts/carrossel.ts), função `iniciarGaleria`, bloco "Troca automática" |

A troca para sozinha com o mouse em cima, com o foco do teclado na galeria, com a aba escondida e para quem ativou "reduzir movimento" no computador. Os testes não conferem a troca em si: veja no `npm run dev -w sites/home`. Decisão registrada em [docs/DECISOES_HOME.md](../docs/DECISOES_HOME.md#h-14--troca-automática-em-parcerias-governamentais-24112026).

---

## Cores e estilos gerais da Home

No começo do [site.css](../sites/home/src/styles/site.css) fica o bloco `:root`, com as **variáveis de cor** do site. Logo depois vêm os estilos comuns: `Tipografia`, `Etiqueta`, `Botões`.

No fim do arquivo ficam os ajustes de tela menor:
- `@media (max-width: 1023px)`: tablet e celular;
- `@media (max-width: 767px)`: só celular.

> Algumas cores foram ajustadas de propósito em relação ao Figma, para garantir a leitura (contraste). Elas estão marcadas com `AA:` no CSS. Antes de mudar, leia [docs/DECISOES_HOME.md](../docs/DECISOES_HOME.md).

**Para se aprofundar:** [docs/CONTEUDO_HOME.md](../docs/CONTEUDO_HOME.md) (edição de conteúdo) e [docs/DECISOES_HOME.md](../docs/DECISOES_HOME.md) (por que algo está diferente do Figma, e pendências).
