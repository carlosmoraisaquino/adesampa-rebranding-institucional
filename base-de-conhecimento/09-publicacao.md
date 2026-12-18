# 09 — Publicação: do seu computador até o site no ar

[← Voltar ao índice](../DOCUMENTACAO.md)

A publicação é **automática**. Você não envia arquivos para o servidor à mão: basta mandar a mudança para o GitHub:

| Ramo (branch) | Publica em |
|---|---|
| `homolog` | adesampa.com.br/intranet/homolog/ (homologação, para conferir) |
| `main` | adesampa.com.br/ (produção, a raiz do domínio) |

O caminho normal é: mudar no `homolog`, conferir em /intranet/homolog/ e depois levar para o `main` (Pull Request `homolog` → `main`).

---

## O caminho de uma mudança

```
Você edita os arquivos
   ↓
commit  (salva uma versão, com uma descrição do que mudou)
   ↓
push no homolog ou no main  (envia para o GitHub)
   ↓
GitHub: testes  ──❌ falhou──→  NADA é publicado. O site no ar continua como estava.
   ↓ ✅ passou
GitHub: decide quais sites publicar
   ↓
GitHub: envia para o servidor de adesampa.com.br, um site por vez, e confere se chegou
   ↓
Site atualizado em adesampa.com.br/intranet/homolog/… (homolog) ou adesampa.com.br/… (main)
```

Acompanhe tudo na aba **Actions** do repositório no GitHub.

---

## Quais sites são publicados?

O GitHub publica **só o que mudou** desde a última publicação que deu certo **naquele ramo**:

| Você mudou… | É publicado |
|---|---|
| Arquivos dentro de `sites/home/` | Só a Home |
| Arquivos dentro de `sites/tech/` | Só o Sampa Tech |
| Arquivos dentro de `sites/teia/` | Só o Teia |
| Algo em `packages/ui/` (cabeçalho, rodapé, cores gerais), `scripts/`, `.github/workflows/`, `package.json`, `package-lock.json`, `.nvmrc` ou `.npmrc` | **Todos** os sites |
| Só os testes (`tests/`) | Nenhum (os testes rodam, mas nada vai para o ar) |
| Só documentação (`docs/`, `base-de-conhecimento/`, `README.md`, `DOCUMENTACAO.md`) | Nenhum (os testes rodam, mas nada vai para o ar) |

**Forçar a publicação:** na aba **Actions**, escolha "Testes e deploy" → **Run workflow**, escolha o ramo (`homolog` ou `main`) e, no campo "site", escreva o nome de um site (ex.: `home`) ou `todos`.

---

## Conferir se a mudança chegou

1. Na aba **Actions**, a execução precisa estar ✅ verde, **incluindo** os passos de deploy.
2. Abra o site e recarregue sem o cache do navegador: **Ctrl+F5**.
3. Ainda vendo a versão antiga? Veja o código-fonte da página (**Ctrl+U**) e procure `site.` seguido de letras e números (ex.: `site.a1b2c3.css`). Esse nome muda sempre que o visual muda.

---

## Quando a publicação falha

| O que aparece | O que fazer |
|---|---|
| ❌ num passo de **teste** | A mudança tem um problema. Abra a execução e leia a anotação de erro. Veja [10 — Erros comuns](10-erros-comuns.md) |
| ❌ no **deploy** de um site, com erro de conexão (ex.: `control socket`) | O servidor recusou a conexão naquele momento. O GitHub já tenta 2 vezes sozinho. Se ainda falhar, abra a execução e clique em **Re-run failed jobs**: só o site que falhou é publicado de novo |
| `Chrome não iniciou o DevTools` | O navegador do teste demorou a abrir. Clique em **Re-run failed jobs** |
| O deploy de um site novo para dizendo que falta o marcador | Falta criar a pasta e o arquivo `.adesampa-site` no servidor (ver [07 — Criar um site](07-criar-site.md#7-o-marcador-no-servidor)) |
| ✅ verde, mas o site parece igual | Primeiro, **Ctrl+F5**. Se continuar, rode **Run workflow** com `todos` |

---

## Endereços e pastas no servidor

| Site | Pasta (homolog) | Endereço (homolog) | Pasta (main) | Endereço (main) |
|---|---|---|---|---|
| Home | `intranet/homolog/` | adesampa.com.br/intranet/homolog/ | raiz | adesampa.com.br/ |
| Sampa Tech | `intranet/homolog/sampa-tech/` | adesampa.com.br/intranet/homolog/sampa-tech/ | `sampa-tech/` | adesampa.com.br/sampa-tech/ |
| Sampa Empreende | `intranet/homolog/sampa-empreende/` | adesampa.com.br/intranet/homolog/sampa-empreende/ | `sampa-empreende/` | adesampa.com.br/sampa-empreende/ |
| Teia | `intranet/homolog/teia/` | adesampa.com.br/intranet/homolog/teia/ | `teia/` | adesampa.com.br/teia/ |

As pastas ficam dentro da pasta pública de adesampa.com.br. Cada uma precisa do marcador `.adesampa-site`.

> ⚠️ **Produção na raiz:** o deploy do `main` troca o `index.html` e o `.htaccess` da raiz de adesampa.com.br. Só crie o marcador da raiz quando a troca do site estiver aprovada (detalhes em [docs/DEPLOY.md](../docs/DEPLOY.md#sites-e-pastas-no-ftp)).

As senhas do servidor ficam guardadas nos *Secrets* do GitHub. **Nunca** as coloque em arquivos do projeto nem em mensagens.

**Para se aprofundar:** [docs/DEPLOY.md](../docs/DEPLOY.md).
