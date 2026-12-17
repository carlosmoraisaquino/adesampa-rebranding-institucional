# Como editar o conteúdo do site Home

Todo o texto do site Home fica em arquivos dentro de `sites/home/src/content/`. Não há painel nem banco de dados: você edita o arquivo, faz o commit e, depois do merge no `main`, o deploy publica.

O build confere cada arquivo. Se faltar um campo obrigatório ou um valor estiver errado, ele falha com uma mensagem que diz o arquivo e o campo.

## Onde está cada texto

| O que mudar | Arquivo |
|---|---|
| Textos da página Início (banner, parcerias governamentais, números, Teia, produtos, Praça) | `paginas/inicio.md` |
| Textos da página Sobre | `paginas/sobre.md` |
| Textos da página Comunicação (manuais, contatos, cabeçalho das notícias) | `paginas/comunicacao.md` |
| Textos da página Publicações | `paginas/publicacoes.md` |
| Página Parcerias governamentais (textos, projetos, fotos, botão e e-mail de contato) | `paginas/parcerias-governamentais.md` (fotos em `src/assets/fotos/parcerias/`) |
| Textos da página Produtos digitais (plataformas, recursos, ícones e botões) | `paginas/produtos-digitais.md` |
| Cards "Destaques e oportunidades" do Início | `destaques.yaml` |
| Texto dos 5 cards "Nossos eixos de atuação" (versão que aparece ao passar o mouse; Início e Sobre) | `eixos.yaml` |
| Revistas ADE SAMPA News e cartilhas | `publicacoes.yaml` |
| Categorias das notícias (os filtros) | `categorias.yaml` |
| Notícias | `noticias/` (um arquivo por notícia) |
| Páginas de Transparência > Acesso à informação | `transparencia/` (um arquivo por página; o nome do arquivo vira o link; formatação explicada no topo do exemplo e em base-de-conhecimento/01-mapa-home.md) |
| Página Transparência > Participação social (texto do topo e cards) | `transparencia/participacao-social.md` (coleção própria `participacaoSocial`; não é uma página de Acesso à informação) |
| Página Transparência (texto do topo e cards) | `transparencia/transparencia.md` (coleção própria `paginaTransparencia`) |
| Página Transparência > Acesso à informação (texto do topo e cards) | `transparencia/acesso-a-informacao.md` (coleção própria `acessoInformacao`; é a página-índice, não uma página de texto) |
| Fotos do carrossel "Parcerias governamentais" (foto, título sobre a foto e descrição) | `paginas/inicio.md`, lista `parcerias.itens` (fotos em `src/assets/fotos/`) |

O cabeçalho e o rodapé **não** ficam aqui: eles são iguais em todos os sites e ficam em `packages/ui/src/data/institucional.ts` (ver [HEADER_FOOTER.md](HEADER_FOOTER.md)).

## Regras de escrita (YAML)

- Textos entre aspas simples: `'Texto'`. Se o texto tiver apóstrofo, escreva-o duas vezes: `'D''Ávila'`.
- Quebra de linha forçada: use aspas duplas e `\n`, por exemplo `"Linha 1\nLinha 2"`. Ela só vale em telas grandes, porque no celular o texto quebra sozinho.
- Parágrafos (em `sobre.md`): use `|-` e deixe uma linha em branco entre eles.
- Links:
  - `''` (vazio): o item aparece, mas não navega (link pendente);
  - `'sobre/'`: página deste site, escrita **sem** barra no começo. O endereço completo é montado sozinho, tanto no teste quanto na produção;
  - `'https://…'`: endereço externo;
  - `'mailto:…'`: e-mail.

## Publicar uma notícia

1. Copie uma notícia existente com um novo nome: próximo número + hífen + resumo do título, em minúsculas e com hífens, por exemplo `noticias/07-feira-de-credito-zona-leste.md`. O nome vira o endereço: `/comunicacao/noticias/07-feira-de-credito-zona-leste/`. Sem ponto no nome (o Astro remove o ponto: `07.noticia` → `07noticia`). Ordem ([lib/conteudo.ts](../sites/home/src/lib/conteudo.ts) `noticiasPublicadas`): data decrescente; empate → número maior primeiro (`localeCompare` com `numeric`). O teste do Figma ([figma-home.json](../tests/visual/figma-home.json)) usa `01-cred-sampa-fundo-de-aval`: não apague nem renomeie sem atualizar o teste.
2. Edite o cabeçalho, que fica entre as linhas `---`:
   - `titulo`, `resumo` (o texto do card, com até 220 caracteres) e `data` (no formato `2026-11-20`);
   - `categoria`: um dos ids (chaves) de `categorias.yaml`, como `microcredito` — não o `nome` exibido;
   - `subtitulo`: opcional;
   - `imagem` + `imagemAlt`: opcionais. Coloque a imagem em `sites/home/src/assets/noticias/` e escreva `imagem: ../../assets/noticias/arquivo.jpg`. A descrição (`imagemAlt`) é obrigatória quando há imagem;
   - `rascunho: true` mantém a notícia fora do site.
3. Escreva o texto abaixo do segundo `---`, com uma linha em branco entre os parágrafos. Links no formato `[texto](https://…)`.

A notícia aparece sozinha:
- na página Comunicação, entre as 6 mais recentes;
- na lista completa;
- na página da categoria;
- na busca;
- em "Também pode interessar" das outras notícias.

## Revistas e cartilhas

Em `publicacoes.yaml`, cada item tem:
- `tipo`: `revista` ou `cartilha`;
- `ordem`: o menor número aparece primeiro;
- `titulo`;
- `capa`: imagem em `src/assets/publicacoes/`;
- `capaAlt`: a descrição da capa;
- `arquivo`: o link do PDF. Enquanto `arquivo` estiver vazio, o card aparece, mas não abre nada.

## Testar no computador

```bash
npm run dev -w sites/home
```

Abra o endereço que aparecer no terminal (por exemplo, `http://localhost:4321/homolog/`).
