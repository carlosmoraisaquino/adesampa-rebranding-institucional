# 12 — Mapa do Sampa Empreende

[← Voltar ao índice](../DOCUMENTACAO.md)

**Pasta do site:** [sites/empreende/](../sites/empreende/) · **Endereço de teste:** adesampa.com.br/intranet/homolog/sampa-empreende/ · **Produção:** adesampa.com.br/sampa-empreende/

Para cada seção: 📝 **Conteúdo** (o que aparece), 🧱 **Estrutura** (como é montada) e 🎨 **Visual** (o termo que você procura com Ctrl+F no [site.css](../sites/empreende/src/styles/site.css)).

> O cabeçalho, o menu e o rodapé estão em [04 — Partes compartilhadas](04-mapa-compartilhado.md). O site foi criado na branch `site-empreende` e entrou na `main` em 07/12/2026.

---

## Arquivo de conteúdo

O site tem uma página só. **Todos os textos, links e fotos** ficam em [inicio.md](../sites/empreende/src/content/paginas/inicio.md). Fotos, ícones e logos: [sites/empreende/src/assets/](../sites/empreende/src/assets/).

---

## Página Sampa Empreende

**Endereço:** /intranet/homolog/sampa-empreende/ · **🧱 Estrutura:** [pages/index.astro](../sites/empreende/src/pages/index.astro)

| Seção | 📝 Conteúdo (`inicio.md` →) | 🧱 Estrutura | 🎨 Visual |
|---|---|---|---|
| **Submenu** (links para as seções) | `submenu` | `index.astro` | `Submenu` |
| **Topo** (foto, trilha e selo) | `hero`. Foto: `assets/fotos/hero-sampa-empreende.jpg` | [Hero.astro](../sites/empreende/src/components/Hero.astro) + [Selo.astro](../sites/empreende/src/components/Selo.astro) | `Hero` |
| **Apoio ao empreendedor** (faixa azul) | `apoio` | [Faixa.astro](../sites/empreende/src/components/Faixa.astro) | `.faixa` |
| **Atendimento ao empreendedor** (3 cartões com foto e aviso) | `atendimento` (`cards`, `aviso`) | `index.astro` | `.atendimento` |
| **Orientação empresarial** (texto + cartão com ícones) | `orientacao` (`itens`) | `index.astro` + [Trechos.astro](../sites/empreende/src/components/Trechos.astro) (negrito com `**`) | `.orientacao` |
| **Cursos** (faixa + um bloco por curso) | `cursosFaixa` e `cursos` | `Faixa.astro` + [Curso.astro](../sites/empreende/src/components/Curso.astro) | `.curso` |
| **Finanças** (faixa) | `financasFaixa` | `Faixa.astro` | `.faixa` |
| **Linhas de crédito** (texto + foto) | `credito` | `index.astro` | `.credito` |
| **Consultoria em gestão financeira** | `consultoria` (`itens`) | `index.astro` | `.consultoria` |
| **Educação financeira** (cartões das plataformas) | `educacao` (`plataformas`) | `index.astro` | `.educacao` |

---

## Tarefas comuns (só conteúdo 🟢)

| Quero… | O que fazer |
|---|---|
| **Colocar o link de um botão** | Troque o `link: ''` do botão pelo endereço completo (`'https://…'`). Hoje estão pendentes: pontos de atendimento, formulário da orientação, inscrição dos 2 cursos, Linhas de crédito, Consultoria e Meu Bolso em Dia |
| **Abrir ou fechar as inscrições de um curso** | `cursos` → `status: { texto: 'Inscrições abertas', cor: verde }`. Use `cor: amarelo` para "em breve" |
| **Destacar palavras em negrito** | Coloque entre `**asteriscos duplos**` (vale nos textos da orientação e da faixa Finanças) |
| **Trocar uma foto** | Ponha a foto nova em `assets/fotos/` e troque o caminho em `imagem:`. Atualize também o `imagemAlt` (descrição para quem não enxerga) |

---

## Links de fora para o site

O menu "Projetos", o rodapé e o card "Sampa Empreende" da Início e da Sobre apontam para este site e para as âncoras das seções (`#atendimento`, `#orientacao`, `#curso-fabrica`, `#curso-gestao`, `#credito`, `#consultoria`, `#educacao-financeira`). Esses links ficam em [institucional.ts](../packages/ui/src/data/institucional.ts) e [Eixos.astro](../sites/home/src/components/Eixos.astro).

> ⚠️ **Não troque o `id` de um curso nem os nomes das âncoras** sem atualizar o `institucional.ts`: o menu e o rodapé de todos os sites apontam para eles. O teste de links avisa se algum quebrar.

**Para se aprofundar:** [docs/CONTEUDO_EMPREENDE.md](../docs/CONTEUDO_EMPREENDE.md) e [docs/DECISOES_EMPREENDE.md](../docs/DECISOES_EMPREENDE.md).
