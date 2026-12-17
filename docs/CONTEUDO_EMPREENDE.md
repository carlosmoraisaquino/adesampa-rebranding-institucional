# Conteúdo — Sampa Empreende (`sites/empreende`)

Página única: `src/content/paginas/inicio.md`, validada pelo schema `inicio` em [content.config.ts](../sites/empreende/src/content.config.ts). Um campo faltando ou com formato errado faz o build falhar com a mensagem do campo.

## Campos

| Campo | Seção | Observações |
|---|---|---|
| `titulo`, `descricao` | `<title>` e meta description | |
| `hero` | Topo | `etiqueta`, `titulo`, `texto` |
| `submenu[]` | Submenu | `{ rotulo, link }`; link = âncora da seção (`#atendimento`…) ou `''` (pendente) |
| `apoio` | Faixa "Apoio ao empreendedor" | `titulo`, `texto` |
| `atendimento` | Atendimento | `cards[]` com `titulo`, `texto`, `imagem`, `imagemAlt` e `email` (só texto) **ou** `botao`; `aviso.destaque` + `aviso.texto` |
| `orientacao` | Orientação empresarial | `texto` aceita `**negrito**` (componente `Trechos`); `itens[]` com `icone`, `titulo`, `texto` |
| `cursosFaixa`, `financasFaixa` | Faixas escuras | `financasFaixa.texto` aceita `**negrito**` |
| `cursos[]` | Um bloco por curso | `id` (vira a âncora), `status.cor` = `verde` \| `amarelo`, `itens[]` (`*itálico*`), `botao`, `imagem`, `imagemAlt`, `imagemFoco` opcional (`centro` \| `baixo`) |
| `credito` | Linhas de crédito | texto + foto |
| `consultoria` | Consultoria em gestão financeira | `titulo` aceita `\n` (entre aspas duplas); `itens[]` com `icone` e `titulo` |
| `educacao` | Educação financeira | `plataformas[]` com `nome`, `texto`, `botao` |

**Ícones** (`orientacao.itens` e `consultoria.itens`): `atendimento-personalizado`, `acompanhamento-periodico`, `visitas-no-local`, `profissionais-cfp`, `encontros-mensais`, `gestao-na-pratica`, `planilhas` (arquivos em `src/assets/icones/`, registrados em `pages/index.astro`). Um ícone novo exige o SVG, o import e o registro no `index.astro`.

**Links** (`botao.link`, `submenu[].link`): mesmas regras dos outros sites, em [lib/conteudo.ts](../sites/empreende/src/lib/conteudo.ts): `''` = pendente, `https://…`, `mailto:`, `#ancora` ou caminho do próprio site.

## Âncoras usadas por outros sites

O menu "Projetos" e o rodapé (em `packages/ui/src/data/institucional.ts`) e o card do eixo na Home (`sites/home/src/components/Eixos.astro`) apontam para `pagina('empreende', '#…')`: `#atendimento`, `#orientacao`, `#curso-fabrica`, `#curso-gestao`, `#credito`, `#consultoria`, `#educacao-financeira`. Renomear um `id` exige atualizar esses links; o teste de links (`tests/build/links.mjs`) acusa âncoras quebradas.
