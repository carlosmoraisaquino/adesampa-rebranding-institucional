# Deploy (adesampa.com.br)

O deploy é automático. Ele é feito pelo workflow [.github/workflows/testes.yml](../.github/workflows/testes.yml).

## Branches e ambientes

| Branch | Ambiente (`ADESAMPA_AMBIENTE`) | Ambiente no GitHub (Settings → Environments) | Endereço |
|---|---|---|---|
| `homolog` | `teste` | `homolog` | https://adesampa.com.br/intranet/homolog/ |
| `main` | `producao` | `producao` | https://adesampa.com.br/ (raiz do domínio) |

A estrutura de pastas é a mesma nos dois ambientes: a Home na raiz do ambiente e os outros sites em subpastas. O mapa fica em `SITES` ([packages/ui/src/data/institucional.ts](../packages/ui/src/data/institucional.ts)), e um teste garante que a homologação nunca sai de `intranet/homolog/` e que a produção nunca entra nela.

Fluxo de trabalho sugerido: trabalhe em `homolog` (ou num PR para `homolog`), confira em adesampa.com.br/intranet/homolog/ e só depois leve para `main` (PR `homolog` → `main`).

## Como funciona

1. **Push no `main` ou no `homolog`** dispara o workflow. Ele também pode ser disparado pelo botão *Run workflow* na aba Actions (escolha a branch no seletor).
2. **Testes:** roda `check`, build, unitários, identidade e links (~2 min). Se algum falhar, nada é publicado e o site no ar continua como estava.
   - Os testes visuais (no Chrome) **só rodam sob demanda**: *Run workflow* com "Rodar também os testes visuais" marcado. Aí rodam **um job por site, em paralelo**, e o deploy só acontece se todos passarem. Cada job guarda as capturas no seu próprio *Artifact* (`relatorios-visuais-<site>`).
   - Push que muda só documentação (`docs/`, `base-de-conhecimento/`, `README.md`, `DOCUMENTACAO.md`) não dispara o workflow.
3. **Planejar:** o script [scripts/deploy-plano.mjs](../scripts/deploy-plano.mjs) decide quais sites publicar.
   - **Sem a variável `FTP_SERVER` cadastrada, o deploy fica desligado:** o plano sai vazio, com um aviso, e o workflow fica verde. É o que acontece no primeiro push do repositório.
   - **Produção tem chave própria:** no `main`, só publica com a variável `DEPLOY_PRODUCAO` = `true`.
   - Ele compara com o commit do **último run bem-sucedido na mesma branch que publicou algum site**. Não compara só com o push anterior. Sem nenhum deploy anterior (ex.: o primeiro depois de cadastrar `FTP_SERVER`), publica **todos**.
   - Mudou algo compartilhado (`packages/`, `scripts/`, workflow, `package*.json`, `.nvmrc`)? Publica **todos** os sites.
   - Caso contrário, publica só os sites cujos arquivos em `sites/<nome>/` mudaram.
   - No *Run workflow*, o campo "site" aceita o nome de um site ou "todos".
4. **Deploy:** um site por vez, por FTPS (servidor da variável `FTP_SERVER`).
   - Antes de enviar, confere o certificado TLS do servidor e o marcador `.adesampa-site` na pasta de destino, para não sobrescrever a pasta errada.
   - Se o envio falhar, tenta **uma** vez mais, depois de 45 s. Se a hospedagem bloqueou o IP da máquina do GitHub, insistir na mesma máquina não adianta: use *Re-run failed jobs*, que costuma pegar outra máquina (outro IP).
   - Entre um site e outro, pausa de 60 s (hospedagens compartilhadas recusam muitas conexões FTP seguidas). Depois do último site, não há pausa.
   - Depois de enviar, confere no ar a página, a 404 e os cabeçalhos de segurança.

## Configuração no GitHub (uma vez)

Em **Settings → Secrets and variables → Actions**:

| Tipo | Nome | Valor |
|---|---|---|
| Variable | `FTP_SERVER` | Nome do servidor FTP **para o qual o certificado TLS é válido**. Nem sempre é `ftp.adesampa.com.br`: em hospedagem compartilhada costuma ser o nome do servidor (ex.: `webNNNN.provedor.net`). O workflow confere e, se o nome não bater, mostra os nomes válidos no erro. |
| Secret | `FTP_USERNAME` | Usuário FTP com acesso à pasta pública de adesampa.com.br. |
| Secret | `FTP_PASSWORD` | Senha desse usuário. |
| Variable | `DEPLOY_PRODUCAO` | `true` liga o deploy de **produção** (branch `main`, raiz de adesampa.com.br). Sem ela, o `main` roda os testes e não publica nada (aviso amarelo). Cadastre só quando a troca do site na raiz estiver aprovada. |

Em **Settings → Environments**, crie os ambientes `homolog` e `producao` (o workflow cria sozinho se não existirem, mas criando você pode configurar):
- **Recomendado em `producao`:** *Required reviewers* (alguém aprova antes de publicar na raiz) e *Deployment branches* = só `main`.
- Em `homolog`: *Deployment branches* = só `homolog`.
- Se produção e homologação usarem **contas FTP diferentes**, cadastre `FTP_USERNAME`/`FTP_PASSWORD` como *Environment secrets* em cada ambiente (eles têm prioridade sobre os do repositório). A variável `FTP_SERVER`, porém, precisa ficar no **repositório** (o job que decide se o deploy está ligado não roda dentro de um ambiente).

## Sites e pastas no FTP

As pastas são **relativas à pasta onde o FTP abre**, que deve ser a pasta pública de adesampa.com.br (a que corresponde a `https://adesampa.com.br/`). `.` = a própria pasta onde o FTP abre.

| Site | Pasta no FTP (`homolog`) | Pasta no FTP (`main`) | Marcador `.adesampa-site` | Homologação | Produção |
|---|---|---|---|---|---|
| `home` | `intranet/homolog/` | `.` (raiz) | `home` | adesampa.com.br/intranet/homolog/ | adesampa.com.br/ |
| `tech` | `intranet/homolog/sampa-tech/` | `sampa-tech/` | `tech` | adesampa.com.br/intranet/homolog/sampa-tech/ | adesampa.com.br/sampa-tech/ |
| `empreende` | `intranet/homolog/sampa-empreende/` | `sampa-empreende/` | `empreende` | adesampa.com.br/intranet/homolog/sampa-empreende/ | adesampa.com.br/sampa-empreende/ |
| `teia` | `intranet/homolog/teia/` | `teia/` | `teia` | adesampa.com.br/intranet/homolog/teia/ | adesampa.com.br/teia/ |

**Antes do primeiro deploy de cada site, em cada ambiente,** crie a pasta pelo FTP ou pelo gerenciador de arquivos da hospedagem e, dentro dela, um arquivo `.adesampa-site` cujo único conteúdo é o nome do site (ex.: `home`). Sem o marcador, o deploy desse site para com um erro e não envia nada. O passo a passo para um site novo está em [NOVO_SITE.md](NOVO_SITE.md).

> **Atenção — produção na raiz.** O deploy do `main` envia o `index.html`, o `404.html` e o **`.htaccess` da Home para a raiz de adesampa.com.br**, substituindo os que estiverem lá. O deploy só apaga arquivos que ele mesmo enviou antes (não apaga o site antigo), mas o `.htaccess` novo **substitui** o antigo: se o site atual (ex.: WordPress, com `/adeeditais/`) depende do `.htaccess` da raiz, ele deixa de funcionar. Por isso, **só crie o marcador `.adesampa-site` na raiz quando a troca do site estiver aprovada**, e faça backup da raiz (principalmente do `.htaccess`) antes. Enquanto o marcador da raiz não existir, o deploy de produção da Home falha sem enviar nada (os outros sites seguem normalmente, se tiverem marcador).

Se a hospedagem abrir o FTP **acima** da pasta pública (ex.: em `/home/usuario/`, com o site em `public_html/`), crie uma conta FTP restrita à pasta pública. As pastas do mapa `SITES` precisam ser relativas à pasta onde o FTP abre.

## Problemas conhecidos

| Sintoma | Causa | O que fazer |
|---|---|---|
| `main` verde, mas nada foi publicado, com o aviso "deploy de produção desligado" | Falta a variável `DEPLOY_PRODUCAO=true`. | Cadastre-a quando a troca da raiz estiver aprovada ([PRIMEIRO_DEPLOY.md](PRIMEIRO_DEPLOY.md#7-produção-raiz-de-adesampacombr--só-quando-a-troca-estiver-aprovada)). |
| Actions verde, mas nada foi publicado, com o aviso "deploy desativado" | A variável `FTP_SERVER` não está cadastrada no repositório. | Cadastre `FTP_SERVER`, `FTP_USERNAME` e `FTP_PASSWORD` (acima) e rode *Run workflow* → `todos`. |
| "O certificado do FTP não vale para …" | `FTP_SERVER` aponta para um nome que não está no certificado (ex.: `ftp.adesampa.com.br` num servidor compartilhado). | Use em `FTP_SERVER` um dos nomes listados na mensagem de erro. |
| "Não encontrei o marcador …" | Erro 67/530: usuário ou senha incorretos. Erro 78: falta a pasta ou o arquivo `.adesampa-site`. | Confira os segredos ou crie a pasta e o marcador (tabela acima). |
| Actions verde, mas o site no ar não mudou | Cache do navegador, ou nenhum site mudou desde o último deploy bem-sucedido. | Ctrl+F5. Para forçar: *Run workflow* → `todos`. |
| "Chrome não iniciou o DevTools" | O Chrome demorou a abrir no runner do GitHub. | Os testes usam uma porta livre escolhida pelo Chrome, esperam 30 s e tentam 3 vezes. Se ainda acontecer, rode o workflow de novo. |
| Deploy de um site falha com `AggregateError: (control socket)` | O servidor recusou a conexão FTP: muitas conexões seguidas do mesmo endereço. | O deploy já tenta 2 vezes. Se ainda falhar, abra a execução e clique em *Re-run failed jobs*: só o site que falhou é publicado de novo. |
| Página antiga no navegador | Cache do navegador. | Ctrl+F5. O HTML é servido com `no-cache`, e CSS/JS têm nome com hash. |
| <a id="pastas-apagadas"></a>Deploy falha com `FTPError: 550 /…: No such file or directory` (pastas apagadas) | Defeito do FTP-Deploy-Action v4.3.5: ele apaga as **pastas** que saíram do build usando `"/" + server-dir` ([syncProvider.ts](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.4/src/syncProvider.ts#L127)). Com caminho relativo, isso quebra quando o FTP não abre na raiz do servidor. | Já tratado: o passo "Conferir a pasta de destino" lê a pasta inicial do FTP (PWD, ex.: `/www`), monta o caminho completo (`/www/intranet/homolog/`), confere que o servidor aceita esse caminho e o usa como `server-dir`. Se esse passo falhar, a mensagem mostra o caminho recusado. |
| Cabeçalhos de segurança ausentes (aviso) | `mod_headers` desativado na hospedagem. | Peça a ativação à hospedagem. O site funciona sem eles. |

## Conferir se o deploy chegou

Abra o site e veja o código-fonte (Ctrl+U). O nome do CSS (`site.<hash>.css`) muda a cada mudança de estilo.
