# Decisões — Sampa Empreende (`sites/empreende`)

Figma: frame "Sampa Empreende" `412:24382` (arquivo `r1NdYceMw9ocdyDDrVQUGW`, 1440 px).

| Id | Decisão |
|---|---|
| E-01 | Site criado na branch `site-empreende` (brunappontes, 30/11–04/12/2026) a partir da base do Sampa Tech; merge na `main` em 07/12/2026, sem conflitos e com todos os testes passando. |
| E-02 | Endereço `adesampa.com.br/intranet/homolog/sampa-empreende/` (pasta FTP `intranet/homolog/sampa-empreende`) na homologação e `adesampa.com.br/sampa-empreende/` (pasta `sampa-empreende`) em produção; marcador `.adesampa-site` = `empreende` (`SITES.empreende` em `institucional.ts`). Até 12/2026, o endereço era `oranilom.com.br/intranet/homolog/sampa-empreende/`, igual nos dois ambientes. |
| E-03 | Página única com submenu de âncoras; o cabeçalho principal recolhe ao rolar (topo fixo, como Tech e Teia). |
| E-04 | Menu "Projetos", rodapé e card do eixo na Home/Sobre ligados ao site e às âncoras das seções (07/12/2026). |
| E-05 | Cores com ajuste de contraste (WCAG AA) marcadas com "AA:" no `site.css`. Responsividade sem Figma (só há 1440 px): mesmas regras dos outros sites (1023 px e 767 px). |
| E-06 | Teste do Figma (`tests/visual/figma-empreende.json` + `reference/empreende/sampa-empreende-1440.png`, 07/12/2026): 13 seções, todas dentro de ±2 px. Topo e faixa Apoio formam um só frame no Figma (Frame 294); a divisa (y 596) foi medida na imagem. |

## Pendências

| Id | O quê |
|---|---|
| P-E1 | Links (`TODO-LINK` em `inicio.md`): pontos de atendimento, formulário da Orientação empresarial, inscrição do Curso fábrica de negócios e do Curso de gestão de negócios, programa Linhas de crédito, inscrição na Consultoria e endereço do Meu Bolso em Dia. |
| P-E2 | E-mail `atendimento@adesampa.com.br` aparece só como texto (sem link `mailto:`), como no Figma. Confirmar se deve virar link. |
