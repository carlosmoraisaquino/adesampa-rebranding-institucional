# Primeiro deploy do repositório novo (adesampa-rebranding-institucional)

Passo a passo para colocar este repositório no ar em **adesampa.com.br**. Ele foi pensado para funcionar assim:

- **1º commit/push:** sobe o código. Os testes rodam e o deploy fica **desligado** (aviso amarelo, execução verde), porque ainda não há `FTP_SERVER`.
- **Configuração:** você cadastra a variável e os segredos no GitHub e cria as pastas com o marcador no servidor.
- **2º commit/push:** o deploy liga e publica **todos** os sites daquela branch.

| Branch | Publica em |
|---|---|
| `homolog` | https://adesampa.com.br/intranet/homolog/ |
| `main` | https://adesampa.com.br/ (raiz) |

Detalhes do funcionamento: [DEPLOY.md](DEPLOY.md).

---

## 1. Criar o repositório no GitHub

Em https://github.com/new, crie o repositório `adesampa-rebranding-institucional` **vazio** (sem README, sem .gitignore, sem licença).

> Se o repositório ficar numa organização ou com outro nome, troque o endereço `caduaquinomorais/adesampa-rebranding-institucional` no `README.md`, em `base-de-conhecimento/08-testes.md` e em `base-de-conhecimento/11-historico.md`.

## 2. Primeiro commit e push (deploy ainda desligado)

Na pasta do projeto:

```bash
cd D:/projetos/adesampa-rebranding-institucional
npm ci                     # confere que as dependências instalam
npm run build && npm test  # opcional: roda tudo antes do GitHub

git init -b main
git add .
git commit -m "Repositório adesampa-rebranding-institucional: publicação em adesampa.com.br"
git remote add origin https://github.com/caduaquinomorais/adesampa-rebranding-institucional.git
git push -u origin main

git switch -c homolog
git push -u origin homolog
```

Na aba **Actions**, as duas execuções devem terminar verdes, com o aviso *"deploy desativado: cadastre a variável FTP_SERVER…"* no job "Planejar o deploy". Isso é o esperado.

## 3. Cadastrar a variável e os segredos

Em **Settings → Secrets and variables → Actions**:

| Aba | Nome | Valor |
|---|---|---|
| *Secrets* | `FTP_USERNAME` | Usuário FTP da hospedagem de adesampa.com.br |
| *Secrets* | `FTP_PASSWORD` | Senha desse usuário |
| *Variables* | `FTP_SERVER` | Nome do servidor FTP (veja abaixo). **Cadastre por último**: é ele que liga o deploy. |
| *Variables* | `DEPLOY_PRODUCAO` | **Não cadastre agora.** É a chave da produção (passo 7). |

**Qual nome usar em `FTP_SERVER`?** O nome para o qual o certificado TLS do FTP é válido. Em hospedagem compartilhada, quase nunca é `ftp.adesampa.com.br`, e sim o nome do servidor (ex.: `webNNNN.provedor.net`), que aparece no painel da hospedagem. Para conferir, no Git Bash:

```bash
echo | openssl s_client -connect NOME-DO-SERVIDOR:21 -starttls ftp 2>/dev/null \
  | openssl x509 -noout -subject -ext subjectAltName
```

O nome usado precisa aparecer em `subject` ou em `DNS:` na resposta. Se não bater, o workflow para com um erro que lista os nomes válidos.

**Conta FTP:** ela precisa abrir na **pasta pública** de adesampa.com.br (a que responde por `https://adesampa.com.br/`). Se abrir acima dela (ex.: `/home/usuario/`, com o site em `public_html/`), crie na hospedagem uma conta FTP restrita à pasta pública.

## 4. Criar os ambientes (recomendado)

Em **Settings → Environments**:

- **`producao`**: marque *Required reviewers* (alguém aprova antes de publicar na raiz) e, em *Deployment branches and tags*, permita só `main`.
- **`homolog`**: em *Deployment branches and tags*, permita só `homolog`.

Se homologação e produção usarem contas FTP diferentes, cadastre `FTP_USERNAME`/`FTP_PASSWORD` dentro de cada ambiente (*Environment secrets*). `FTP_SERVER` fica sempre no repositório.

## 5. Preparar as pastas no servidor (homologação)

Pelo gerenciador de arquivos da hospedagem ou por um programa de FTP, dentro da pasta pública de adesampa.com.br, crie as pastas e, em cada uma, um arquivo `.adesampa-site` (com o ponto no começo) cujo **único conteúdo** é o nome do site:

| Pasta | Conteúdo do `.adesampa-site` |
|---|---|
| `intranet/homolog/` | `home` |
| `intranet/homolog/sampa-tech/` | `tech` |
| `intranet/homolog/sampa-empreende/` | `empreende` |
| `intranet/homolog/teia/` | `teia` |

Sem o marcador, o deploy daquele site para com erro e não envia nada (proteção contra sobrescrever a pasta errada).

## 6. Segundo commit: publicar a homologação

Com tudo cadastrado, qualquer push no `homolog` publica **todos** os sites em adesampa.com.br/intranet/homolog/ (não houve deploy antes, então o plano publica tudo):

```bash
git switch homolog
# faça a mudança que quiser (ou um commit vazio)
git commit --allow-empty -m "Primeiro deploy da homologação em adesampa.com.br/intranet/homolog/"
git push
```

Também dá para disparar sem commit: **Actions → Testes e deploy → Run workflow**, branch `homolog`, site `todos`.

Ao final, confira: https://adesampa.com.br/intranet/homolog/ , /intranet/homolog/sampa-tech/ , /intranet/homolog/sampa-empreende/ e /intranet/homolog/teia/.

## 7. Produção (raiz de adesampa.com.br) — só quando a troca estiver aprovada

> ⚠️ O deploy do `main` **substitui o `index.html`, o `404.html` e o `.htaccess` da raiz** de adesampa.com.br. O site atual pode deixar de funcionar (ex.: WordPress e endereços como `/adeeditais/`, que dependem do `.htaccess`). O deploy **não apaga** arquivos que ele não enviou, mas o `.htaccess` novo assume o domínio.

A produção tem **duas travas**:
- a variável `DEPLOY_PRODUCAO`: sem ela (ou com valor diferente de `true`), o `main` roda os testes e **não publica nada** (execução verde, aviso amarelo). É o estado inicial;
- o marcador `.adesampa-site` em cada pasta: sem ele, o deploy daquele site falha sem enviar nada.

Quando a troca for aprovada:

1. Faça **backup** da raiz da hospedagem (pelo menos o `.htaccess` e o `index.*`).
2. Crie os marcadores de produção:

   | Pasta | Conteúdo do `.adesampa-site` |
   |---|---|
   | raiz (a própria pasta pública) | `home` |
   | `sampa-tech/` | `tech` |
   | `sampa-empreende/` | `empreende` |
   | `teia/` | `teia` |

   Se alguma dessas pastas já existir com conteúdo do site antigo, combine antes o que fazer com ela.
3. Em **Settings → Secrets and variables → Actions → Variables**, cadastre `DEPLOY_PRODUCAO` = `true`.
4. Leve o código para o `main` com um Pull Request `homolog` → `main` e faça o merge (ou rode **Run workflow** no `main`, site `todos`). Como nunca houve deploy no `main`, ele publica **todos** os sites.
5. Se o ambiente `producao` tiver *Required reviewers*, aprove o deploy na execução.

## Problemas no caminho

Veja a tabela de [DEPLOY.md — Problemas conhecidos](DEPLOY.md#problemas-conhecidos).
